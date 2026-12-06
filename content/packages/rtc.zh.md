---
title: "deki-rtc"
card: "用 DS3231 时钟记录时间。"
slug: "rtc"
category: "peripheral"
summary: "实时时钟外设。通过场景组件读写实际时间，后端为 DS3231（I²C）。"
repo: "https://github.com/dekiengine/deki-rtc"
depends:
  - deki-i2c
chip: "DS3231"
bus: "I²C"
cover: "/img/packages/rtc.png"
---
把实时时钟当作场景组件来用：读取时间、设置时间。`DS3231RTCComponent` 通过 I&sup2;C 与 DS3231 通信，`SystemClockRTCComponent` 读取电脑的时钟，所以场景在编辑器里也照常工作。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-rtc 参考文档](https://dekiengine.github.io/deki-rtc/zh/) 中。
