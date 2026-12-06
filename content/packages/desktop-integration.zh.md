---
title: "deki-desktop-integration"
card: "构建到 Windows、Linux、macOS 或浏览器。"
slug: "desktop-integration"
category: "platform"
summary: "Desktop 和 Web 目标：把游戏构建为 Windows、Linux 或 macOS 程序，或用 Emscripten 构建为能在浏览器里玩的网页。"
repo: "https://github.com/dekiengine/deki-desktop-integration"
cover: "/img/packages/desktop-integration.png"
---
`deki-esp32-integration` 的桌面版：为 Windows、Linux 和 macOS 设置内存和文件系统。窗口和输入由 `deki-sdl3-integration` 提供。

从 0.40 起，它还提供 **Web** 目标：在构建面板中选择 Web，按下 Build & Open in Browser，同一个项目就会用 Emscripten 构建成网页，并在浏览器里打开。第一次时编辑器会安装 Emscripten（约 2 GB），网页的文件可以放到任何网站上。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-desktop-integration 参考文档](https://dekiengine.github.io/deki-desktop-integration/zh/) 中。
