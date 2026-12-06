---
title: "deki-ble"
card: "与低功耗蓝牙设备通信。"
slug: "ble"
category: "bus"
summary: "低功耗蓝牙抽象。面向 BLE 外设（peripheral）和中心设备（central）的引擎侧接口。"
repo: "https://github.com/dekiengine/deki-ble"
cover: "/img/packages/ble.png"
---
给游戏用的低功耗蓝牙：扫描、广播、运行 GATT 服务器、保持连接。这个包是你的代码调用的接口，背后的实现由平台包提供：ESP32 上是 ESP-IDF 的 BLE 协议栈，桌面上是操作系统的。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-ble 参考文档](https://dekiengine.github.io/deki-ble/zh/) 中。
