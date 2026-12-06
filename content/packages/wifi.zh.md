---
title: "deki-wifi"
card: "连接 Wi-Fi 并报告状态。"
slug: "wifi"
category: "bus"
summary: "Wi-Fi 抽象。连接、断开并报告状态；具体后端由平台集成包提供。"
repo: "https://github.com/dekiengine/deki-wifi"
cover: "/img/packages/wifi.png"
---
给游戏用的 Wi-Fi：连接、断开、读取状态、扫描接入点。这个包是你的代码调用的接口，背后的实现由平台包提供：ESP32 上是 ESP-IDF，桌面上是操作系统。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-wifi 参考文档](https://dekiengine.github.io/deki-wifi/zh/) 中。
