---
title: "deki-http"
card: "Fetch a URL in one call on desktop builds."
slug: "http"
category: "data"
summary: "HTTP client for the editor and desktop builds: one call fetches a URL, through WinHTTP or curl. Embedded boards use their own network stack."
repo: "https://github.com/dekiengine/deki-http"
cover: "/img/packages/http.png"
---
Fetches a URL for packages that need the network, in one call: `DekiHttp::FetchUrl(url)` returns the reply, or an empty string if the fetch failed. It is for the editor and desktop builds, through WinHTTP or curl. Embedded boards use their own network stack.

Every component it adds, every exported property and its changelog are in
the [deki-http reference](https://dekiengine.github.io/deki-http/).
