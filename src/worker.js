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
 *   -> point Ko-fi's webhook at https://developer.dekiengine.com/api/kofi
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

// The site itself is on GitHub Pages (.github/workflows/pages.yml), out of
// reach of the IP blocks Spanish ISPs put on Cloudflare during football
// matches. This Worker stays for what Pages cannot do: the store's developer
// page, which must not be framed (a header, static/_headers) and is the one
// origin the store's API answers, and the donation counter's API. It is
// reached as developer.dekiengine.com; any other page asked for there goes to
// the same page on the site.
const SITE = 'https://dekiengine.com';
const DEVELOPER_PAGE = /^\/(?:(?:ja|ko|zh)\/)?store\/developer(?:\/|$)/;

function siteRedirect(url) {
  if (url.hostname !== 'developer.dekiengine.com') {
    return null;
  }
  const path = url.pathname;
  if (path.startsWith('/api/') || DEVELOPER_PAGE.test(path)) {
    return null;
  }
  // The files the developer page loads (CSS, scripts, images, fonts) have an
  // extension; pages do not.
  const last = path.slice(path.lastIndexOf('/') + 1);
  if (last.includes('.') && !last.endsWith('.html')) {
    return null;
  }
  return Response.redirect(SITE + path + url.search, 301);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    const toSite = siteRedirect(url);
    if (toSite) {
      return toSite;
    }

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

  let payload;
  try {
    const form = await request.formData();
    payload = JSON.parse(form.get('data') || '{}');
  } catch {
    return new Response('Could not read that.', { status: 400 });
  }

  // The token is the only thing standing between this endpoint and anyone who
  // fancies moving the bar. No token configured means the endpoint is shut.
  if (!env.KOFI_VERIFICATION_TOKEN) {
    console.error('kofi: KOFI_VERIFICATION_TOKEN is not set - webhook refused');
    return new Response('Not configured.', { status: 503 });
  }
  if (payload.verification_token !== env.KOFI_VERIFICATION_TOKEN) {
    return new Response('No.', { status: 401 });
  }

  if (!env.DB) {
    console.error('kofi: D1 binding DB is missing - donation not recorded');
    return new Response('Not configured.', { status: 503 });
  }

  const id = String(payload.message_id || payload.kofi_transaction_id || '').slice(0, 128);
  const amount = Number.parseFloat(payload.amount);
  if (!id || !Number.isFinite(amount)) {
    return new Response('Nothing to record.', { status: 400 });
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
        String(payload.currency || 'EUR').slice(0, 8),
        String(payload.type || 'Donation').slice(0, 32)
      )
      .run();
  } catch (err) {
    console.error('kofi: insert failed', err);
    return new Response('Could not record that.', { status: 500 });
  }

  return new Response('ok', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

/**
 * What the bar reads: Ko-fi out of D1, GitHub out of its API, both in cents.
 *
 * A part that cannot be read comes back null rather than zero, so the page can
 * tell "nothing yet" apart from "could not ask" and keep its built-in figure
 * for the second one.
 */
async function handleDonations(request, env, ctx) {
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

  return new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Short, because the point of this endpoint is that it moves.
      'cache-control': 'public, max-age=60',
    },
  });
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
