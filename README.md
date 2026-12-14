# deki-web

The website for [Deki Engine](https://dekiengine.com): the home page, docs for
packages, the blog, the store pages, in English, Japanese, Chinese and Korean.

Built with [Hugo](https://gohugo.io) (extended, 0.165.0) and served by a
Cloudflare Worker (`src/worker.js`), which every push to `main` deploys.

## The store pages

The store's pages are made from its live catalog. Before Hugo runs, the
build fetches `https://store.dekiengine.com/catalog.json` and its signature,
checks the signature against the store's public keys
(`tools/store-catalog.mjs`, keys in `tools/store-keys.json`), and writes the
catalog to `data/store.json`. A catalog that is not signed by one of those
keys, or a store that cannot be read, stops the build, and the site online
stays as it was. When the store has no catalog yet, the store lists no apps.

Publishing the store starts a build of this site through a Workers Builds
deploy hook (Settings, Builds, Deploy Hooks, for `main`), so a new catalog
needs no commit here. The hook's address is a secret: it stays with the store
owner, as `DEKI_WEB_DEPLOY_HOOK` (deki-store-app's README).

Tests: `node --test tools/store-catalog.test.mjs`.

## Running it locally

```sh
hugo server
```

Then open http://localhost:1313.

The store pages show the apps in `data/store.json`. The deploy fills it with
the store's live catalog first, so to see the real apps locally run

```sh
node tools/store-catalog.mjs
```

before `hugo server`. Without it the store lists no apps.

## Layout

| Folder | What is in it |
| --- | --- |
| `content/` | Pages and posts, one file per language (`.ja.md`, `.zh.md`, `.ko.md`) |
| `layouts/` | Templates |
| `static/` | Files served as they are: CSS, JavaScript, images, the web demos |
| `data/` | The store catalog, sponsors, the editor release and more |
| `i18n/` | Interface text for each language |
| `src/worker.js` | The Worker: serves the site and the donations counter |
