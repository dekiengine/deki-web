---
title: "deki-json"
card: "Read JSON at runtime, on boards and the desktop."
slug: "json"
category: "data"
summary: "JSON parsing for packages that need it at runtime. Wraps ESP-IDF cJSON on embedded; equivalent on desktop."
repo: "https://github.com/dekiengine/deki-json"
cover: "/img/packages/json.png"
---
Reads JSON while the game runs: a reply from a server, a settings file. Other packages pull it in when they need it. On an ESP32 it uses ESP-IDF's cJSON, and the desktop build uses an equivalent.

Every component it adds, every exported property and its changelog are in
the [deki-json reference](https://dekiengine.github.io/deki-json/).
