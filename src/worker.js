/**
 * dekiengine.com worker.
 *
 * Serves the Hugo build out of ASSETS, plus two API routes:
 *
 *   POST /api/kofi       Ko-fi's webhook, one row per donation
 *   GET  /api/donations  what the milestone bar reads
 *
 * Setup for donations (once, see DONATIONS.md):
 *   wrangler d1 migrations apply deki-donations --remote
 *   wrangler secret put KOFI_VERIFICATION_TOKEN
 *   wrangler secret put GITHUB_SPONSORS_TOKEN     (optional)
 *   -> point Ko-fi's webhook at https://dekiengine.com/api/kofi
 *
 * Both degrade to something honest when a binding or secret is missing: the
 * bar falls back to the figure baked into the page at build time.
 *
 * No money passes through here. Donations are paid on Ko-fi and GitHub
 * Sponsors; this only counts them, and keeps nothing about the donor.
 */

// /modules/* was the original URL space for what the editor, the manifest
// (deki-packages.json) and the CLI (--packages-add) have always called
// packages. The docs were the last thing still saying "module", so they moved
// to /packages/*. These were live URLs, so the old ones keep working.
const MODULES_PREFIX = '/modules';

function packagesRedirect(url) {
  if (url.pathname !== MODULES_PREFIX && !url.pathname.startsWith(MODULES_PREFIX + '/')) {
    return null;
  }
  const target = new URL(url);
  target.pathname = '/packages' + url.pathname.slice(MODULES_PREFIX.length);
  return Response.redirect(target.toString(), 301);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/kofi') {
      return handleKofiWebhook(request, env);
    }

    if (url.pathname === '/api/donations') {
      return handleDonations(request, env, ctx);
    }

    const redirect = packagesRedirect(url);
    if (redirect) {
      return redirect;
    }

    return env.ASSETS.fetch(request);
  },
};

/* ------------------------------------------------------------------ money */

// What the bar counts as "this month". Ko-fi donations are mostly one-offs, so
// a rolling 30 days is the honest way to put them beside GitHub's monthly
// figure, and it moves the moment money arrives.
const DONATION_WINDOW_DAYS = 30;

// How long the GitHub figure is cached. It only changes when someone starts or
// stops sponsoring, and the API is rate limited.
const GITHUB_CACHE_SECONDS = 900;

// How long a whole /api/donations answer is kept. Short, because the point of
// the endpoint is that it moves; long enough that a flood of requests (with or
// without ?anything on the end) reads D1 once a minute, not once a request.
const DONATIONS_CACHE_SECONDS = 60;
const DONATIONS_CACHE_KEY = 'https://dekiengine.com/__cache/donations';

// Bounds on what the Ko-fi webhook will take. Its form is a few hundred bytes,
// and a single payment over the cap is not a figure the bar should show
// without someone looking first.
const KOFI_MAX_BODY_BYTES = 16 * 1024;
const KOFI_MAX_AMOUNT = 10000;

// The kinds of payment Ko-fi's webhook sends (its `type` field).
const KOFI_TYPES = new Set(['Donation', 'Subscription', 'Commission', 'Shop Order']);

// GitHub only shows the income to the account itself or an admin of the org.
// Anyone else gets 0 rather than an error, which would read as "nobody
// sponsors", so the query also asks whether this token is one of the people
// allowed to see it: isViewer for a user, viewerCanAdminister for an org.
const SPONSORS_QUERY = `
  query($login: String!) {
    user(login: $login) {
      isViewer
      monthlyEstimatedSponsorsIncomeInCents
      sponsors { totalCount }
    }
    organization(login: $login) {
      viewerCanAdminister
      monthlyEstimatedSponsorsIncomeInCents
      sponsors { totalCount }
    }
  }`;

/**
 * Ko-fi's webhook. It posts a form with one field, `data`, holding JSON.
 *
 * Answer 200 for anything we understood, including a repeat: Ko-fi retries
 * what it thinks failed, and a retry storm is worse than a lost row.
 *
 * The payload carries the donor's name, email and message. None of it is
 * kept: the bar needs an amount, a currency and a time, and Ko-fi's id only
 * so that a retried webhook is not counted twice.
 */
async function handleKofiWebhook(request, env) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed.', {
      status: 405,
      headers: { Allow: 'POST', 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  // Anyone can post here, token or not, so the body is bounded before any of
  // it is parsed. Ko-fi's form is well under 1 KB; the cap only has to be
  // generous. content-length can be absent or lie, so what is read is capped
  // as well.
  const declared = Number(request.headers.get('content-length'));
  if (declared > KOFI_MAX_BODY_BYTES) {
    return new Response('Too large.', { status: 413 });
  }

  let payload;
  try {
    const bytes = await readCapped(request, KOFI_MAX_BODY_BYTES);
    if (!bytes) {
      return new Response('Too large.', { status: 413 });
    }
    const form = await new Response(bytes, {
      headers: { 'content-type': request.headers.get('content-type') || '' },
    }).formData();
    payload = JSON.parse(form.get('data') || '{}');
  } catch {
    return new Response('Could not read that.', { status: 400 });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return new Response('Could not read that.', { status: 400 });
  }

  // The token is the only thing standing between this endpoint and anyone who
  // fancies moving the bar. No token configured means the endpoint is shut.
  if (!env.KOFI_VERIFICATION_TOKEN) {
    console.error('kofi: KOFI_VERIFICATION_TOKEN is not set - webhook refused');
    return new Response('Not configured.', { status: 503 });
  }
  if (!(await tokensMatch(payload.verification_token, env.KOFI_VERIFICATION_TOKEN))) {
    return new Response('No.', { status: 401 });
  }

  if (!env.DB) {
    console.error('kofi: D1 binding DB is missing - donation not recorded');
    return new Response('Not configured.', { status: 503 });
  }

  // Even with the token, nothing outside what Ko-fi actually sends gets in:
  // whoever holds it (it is on Ko-fi's dashboard) could otherwise put any
  // figure on the bar.
  const id = String(payload.message_id || payload.kofi_transaction_id || '').slice(0, 128);
  const amount = Number.parseFloat(payload.amount);
  const currency = payload.currency == null ? 'EUR' : String(payload.currency);
  const kind = payload.type == null ? 'Donation' : String(payload.type);
  if (!id || !Number.isFinite(amount)) {
    return new Response('Nothing to record.', { status: 400 });
  }
  if (!(amount >= 0 && amount <= KOFI_MAX_AMOUNT) || !/^[A-Z]{3}$/.test(currency) || !KOFI_TYPES.has(kind)) {
    // It came with the right token, so it is worth knowing about. Nothing in
    // this line is about the donor.
    console.error('kofi: refused', JSON.stringify({ amount, currency, kind }).slice(0, 200));
    return new Response('Not a payment Ko-fi would send.', { status: 400 });
  }
  // A free shop item is a real order but no money: thank Ko-fi so it does not
  // send it again, and leave the bar and its count alone.
  if (amount === 0) {
    return new Response('ok', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }

  try {
    await env.DB.prepare(
      `INSERT INTO donations (kofi_id, received_at, amount, currency, kind)
       VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT(kofi_id) DO NOTHING`
    )
      .bind(
        id,
        new Date().toISOString(),
        amount,
        currency,
        kind
      )
      .run();
  } catch (err) {
    console.error('kofi: insert failed', err);
    return new Response('Could not record that.', { status: 500 });
  }

  return new Response('ok', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

/**
 * The request body, or null if it runs past `limit` bytes. Stops reading at
 * the limit rather than taking the whole thing and measuring it afterwards.
 */
async function readCapped(request, limit) {
  if (!request.body) {
    return new Uint8Array(0);
  }
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.byteLength;
  }
  return bytes;
}

/**
 * Compares the token Ko-fi sent with ours without the time taken giving away
 * how much of it matched. Both sides are hashed first, so the comparison is
 * always of two 32-byte digests and the length of the secret does not leak
 * either.
 */
async function tokensMatch(sent, expected) {
  if (typeof sent !== 'string') {
    return false;
  }
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(sent)),
    crypto.subtle.digest('SHA-256', encoder.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

/**
 * What the bar reads: Ko-fi out of D1, GitHub out of its API, both in cents.
 *
 * A part that cannot be read comes back null rather than zero, so the page can
 * tell "nothing yet" apart from "could not ask" and keep its built-in figure
 * for the second one.
 */
async function handleDonations(request, env, ctx) {
  // The answer takes nothing from the request, so one fixed key serves every
  // caller and a cache-busting query string still lands on it.
  // cache-control on its own would not do this: Cloudflare does not cache what
  // a Worker generates.
  const cacheKey = new Request(DONATIONS_CACHE_KEY);
  const cache = caches.default;
  const hit = await cache.match(cacheKey);
  if (hit) {
    return hit;
  }

  const [kofi, github] = await Promise.all([kofiTotal(env), githubTotal(env, ctx)]);

  const body = {
    kofi_cents: kofi ? kofi.cents : null,
    kofi_count: kofi ? kofi.count : null,
    currencies: kofi ? kofi.currencies : [],
    github_cents: github ? github.cents : null,
    github_count: github ? github.count : null,
    window_days: DONATION_WINDOW_DAYS,
    updated: new Date().toISOString(),
  };

  const parts = [body.kofi_cents, body.github_cents].filter((n) => typeof n === 'number');
  body.monthly_cents = parts.length ? parts.reduce((a, b) => a + b, 0) : null;
  body.count = (body.kofi_count || 0) + (body.github_count || 0);

  const response = new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Short, because the point of this endpoint is that it moves.
      'cache-control': 'public, max-age=' + DONATIONS_CACHE_SECONDS,
    },
  });
  if (ctx) {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }
  return response;
}

async function kofiTotal(env) {
  if (!env.DB) {
    return null;
  }
  const since = new Date(Date.now() - DONATION_WINDOW_DAYS * 86400_000).toISOString();
  try {
    const rows = await env.DB.prepare(
      `SELECT currency, SUM(amount) AS total, COUNT(*) AS n
         FROM donations WHERE received_at >= ?1 GROUP BY currency`
    )
      .bind(since)
      .all();

    let cents = 0;
    let count = 0;
    const currencies = [];
    for (const row of rows.results || []) {
      // Everything is added at face value. Ko-fi pays out in one currency, so
      // a second one showing up here is worth knowing about rather than
      // quietly converting at a rate we do not have.
      cents += Math.round(Number(row.total) * 100);
      count += Number(row.n);
      currencies.push(row.currency);
    }
    return { cents, count, currencies };
  } catch (err) {
    console.error('donations: could not read D1', err);
    return null;
  }
}

async function githubTotal(env, ctx) {
  if (!env.GITHUB_SPONSORS_TOKEN) {
    return null;
  }
  const login = env.GITHUB_SPONSORS_LOGIN || 'dekiengine';
  const cacheKey = new Request('https://dekiengine.com/__cache/sponsors/' + login);
  const cache = caches.default;

  const hit = await cache.match(cacheKey);
  if (hit) {
    return hit.json();
  }

  let node = null;
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        authorization: 'bearer ' + env.GITHUB_SPONSORS_TOKEN,
        'content-type': 'application/json',
        // GitHub rejects a request with no user agent.
        'user-agent': 'dekiengine.com',
      },
      body: JSON.stringify({ query: SPONSORS_QUERY, variables: { login } }),
    });
    if (!res.ok) {
      console.error('sponsors: github answered ' + res.status);
      return null;
    }
    const json = await res.json();
    // An account is a user or an org; asking for both means not caring which.
    node = json?.data?.user || json?.data?.organization || null;
  } catch (err) {
    console.error('sponsors: github fetch failed', err);
    return null;
  }
  if (!node) {
    return null;
  }
  if (!node.isViewer && !node.viewerCanAdminister) {
    // A 0 from a token that cannot see the income is not a figure. Null keeps
    // the bar on the one baked into the page.
    console.error('sponsors: the token cannot see income for ' + login + ' - ignoring it');
    return null;
  }

  const value = {
    cents: Number(node.monthlyEstimatedSponsorsIncomeInCents || 0),
    count: Number(node.sponsors?.totalCount || 0),
  };
  const stash = new Response(JSON.stringify(value), {
    headers: { 'cache-control': 'max-age=' + GITHUB_CACHE_SECONDS },
  });
  if (ctx) {
    ctx.waitUntil(cache.put(cacheKey, stash));
  }
  return value;
}
