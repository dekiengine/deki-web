# The milestone bar

The bar on `/donate/` and at the bottom of the front page shows what is coming
in per month against `goal_eur` in `hugo.toml`.

No money passes through the site. Donations are paid on Ko-fi and GitHub
Sponsors, straight to those accounts; the site only counts them.

It reads two things, in this order:

1. **The figure baked into the page.** `data/sponsors.json`, zero until there
   is a reason to change it by hand. This is what someone sees with JavaScript
   off, and what they see if the API is having a bad day.
2. **`/api/donations`**, fetched when the page loads by `static/js/goal.js`.
   Ko-fi out of D1, where its webhook writes a row the second a donation
   lands; GitHub out of its API. Nothing runs on anyone's computer and nothing
   is committed: the bar moves while a donor is still looking at it.

All three steps below are done (2026-10-19). They stay here for a new setup:
until they are done, `/api/donations` answers `null` and the bar stays at the
baked figure.

## Wiring it up

Three steps, once.

### 1. The table: done

`donations` exists in the D1 database `deki-donations` in production, created
2026-10-19 from `migrations/0001_create_donations.sql` and recorded as applied,
so `wrangler d1 migrations apply deki-donations --remote` has nothing to do.

It used to live in `deki-waitlist`, named for the editor waitlist it started
out holding. D1 cannot rename a database, so the table moved to a new one; it
was still empty, so no rows had to be copied.

### 2. Ko-fi's webhook

In Ko-fi: **More, API**. Set the webhook URL to:

```
https://dekiengine.com/api/kofi
```

Copy the **Verification Token** from the same page and give it to the worker:

```bash
npx wrangler secret put KOFI_VERIFICATION_TOKEN
```

That token is the whole lock on the endpoint. Without it set, `/api/kofi`
answers 503 and records nothing, which is the right way round: better to miss a
row than to let anyone move the bar.

Even with the right token, the endpoint takes only what Ko-fi would send: a
body of at most 16 KB, an amount above 0 and at most 10,000, a three-letter
currency code (`EUR`, `USD`, ...) and a `type` of `Donation`, `Subscription`,
`Commission` or `Shop Order`. Anything else gets a 400 (413 for a body that is
too big) and no row. An amount of exactly 0 (a free shop item) gets `ok` and no
row, so Ko-fi does not send it again.

Ko-fi has a **Send test** button on the same page. Press it, then open
`https://dekiengine.com/api/donations`: `kofi_cents` should be a number. The
answer is cached for 60 seconds, so give it a minute.

### 3. GitHub Sponsors (optional)

Sponsorship income is private, so this one needs a token:

```bash
npx wrangler secret put GITHUB_SPONSORS_TOKEN
```

Set (2026-10-18). A **classic** token with only `read:org`, created by an
admin of the `dekiengine` org. Both halves of that matter:

- **Classic, not fine-grained.** GitHub documents no fine-grained permission
  for Sponsors data, and fine-grained tokens are widely reported to get `null`
  back for it.
- **An org admin's.** GitHub shows the income only to the account itself or an
  org admin, and answers anyone else with `0` rather than an error. The worker
  asks whether the token can administer the org and ignores it when it cannot,
  so a token that lost its view logs `sponsors: the token cannot see income`
  instead of telling the bar nobody sponsors.

If sponsorship ever lands on a personal account instead, use `read:user` and
set `GITHUB_SPONSORS_LOGIN` to that username.

Leave it unset and the bar simply counts Ko-fi.

## What the endpoint gives away

`/api/donations` is public, and returns totals only: money per month, how many
supporters, which currencies. The worker keeps the whole answer in Cloudflare's
cache for 60 seconds under one fixed key, so however it is asked (a query
string on the end included), D1 is read at most about once a minute.

Ko-fi's webhook also carries the donor's name, email and message. The worker
keeps none of it: each row is Ko-fi's message id (so a retried webhook is not
counted twice), the time, the amount, the currency and the kind of payment.
An earlier version had a column for the name; it never held one, and the table
in `deki-donations` was created without it.

## When a number looks wrong

- **The bar is at the built-in figure.** `/api/donations` returned `null` for
  everything, so the page kept what it shipped with. Usually the table does not
  exist yet, or the Ko-fi secret is not set.
- **dekiengine.com will not load at all, from Spain.** ISPs there block
  Cloudflare addresses while LaLiga matches are on, and the worker's
  workers.dev address is on the same blocked addresses. To test meanwhile, use
  Cloudflare WARP (the 1.1.1.1 app) or any VPN.
- **Ko-fi money is missing.** The bar counts the last 30 days, because Ko-fi
  donations are mostly one-offs and the bar is per month. Older ones drop off.
  A single payment over 10,000, or a `type` the worker does not know, is
  refused with a 400 and logged as `kofi: refused` in the worker's logs.
- **A donation arrived twice.** It will not: rows are keyed on Ko-fi's message
  id, and a retry is ignored.
- **A second currency shows up in `currencies`.** Everything is added at face
  value. Ko-fi pays out in one currency, so this is worth a look rather than a
  conversion at a rate the worker does not have.
