# deki-web

The website for [Deki Engine](https://dekiengine.com): the home page, docs for
packages, the blog, the store pages, in English, Japanese, Chinese and Korean.

Built with [Hugo](https://gohugo.io) (extended, 0.165.0) and served by a
Cloudflare Worker (`src/worker.js`), which every push to `main` deploys.

## Running it locally

```sh
hugo server
```

Then open http://localhost:1313.

## Layout

| Folder | What is in it |
| --- | --- |
| `content/` | Pages and posts, one file per language (`.ja.md`, `.zh.md`, `.ko.md`) |
| `layouts/` | Templates |
| `static/` | Files served as they are: CSS, JavaScript, images, the web demos |
| `data/` | The store catalog, sponsors, the editor release and more |
| `i18n/` | Interface text for each language |
| `src/worker.js` | The Worker: serves the site and the donations counter |
