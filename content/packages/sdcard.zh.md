---
title: "deki-sdcard"
card: "游戏运行时从 SD 卡加载资源。"
slug: "sdcard"
category: "bus"
summary: "SD 卡支持。挂载 SD 卡，让资源管理器在运行时从中流式读取。"
repo: "https://github.com/dekiengine/deki-sdcard"
cover: "/img/packages/sdcard.png"
---
在启动场景里放一个 `SDCardComponent`，填上卡的引脚（SDMMC 或 SPI），卡就会在启动时挂载，游戏运行时可以从上面流式读取资源。在桌面上，同样的读取走普通文件系统。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-sdcard 参考文档](https://dekiengine.github.io/deki-sdcard/zh/) 中。
