---
title: "deki-http"
card: "桌面构建中一次调用获取 URL。"
slug: "http"
category: "data"
summary: "用于编辑器和桌面构建的 HTTP 客户端：一次调用获取一个 URL，通过 WinHTTP 或 curl 实现。嵌入式开发板使用自己的网络协议栈。"
repo: "https://github.com/dekiengine/deki-http"
cover: "/img/packages/http.png"
---
为需要联网的包获取一个 URL，只需一次调用：`DekiHttp::FetchUrl(url)` 返回回复内容，获取失败时返回空字符串。它用于编辑器和桌面构建，通过 WinHTTP 或 curl 实现。嵌入式开发板使用自己的网络协议栈。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-http 参考文档](https://dekiengine.github.io/deki-http/zh/) 中。
