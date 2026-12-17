---
title: "deki-camera"
card: "摄像头的最新画面，直接交给你的游戏。"
slug: "camera"
category: "peripheral"
summary: "摄像头接口：开启、关闭和最新画面。驱动由开发板的平台包提供。"
repo: "https://github.com/dekiengine/deki-camera"
status: "将随 0.70 推出"
chip: "SC2336"
bus: "MIPI-CSI"
cover: "/img/packages/camera.png"
---
`deki-camera` 把摄像头拍到的最新画面交给游戏。`Camera::GetCurrent()` 返回开发板的摄像头；设备没有摄像头时返回空，游戏可以据此隐藏需要它的部分。`Start()` 开启摄像头，`Take()` 取得最新画面，`Stop()` 关闭它并归还内存。

画面是 RGB565，也就是大多数屏幕使用的格式。`ToGrey()` 给出画面的亮度，[deki-qr](/zh/packages/qr/) 就从中读取二维码。

摄像头只在 `Start()` 和 `Stop()` 之间拍摄，这个包不保存任何画面，也不会把画面发送到任何地方。

驱动来自开发板的平台包。第一个驱动面向 ESP32-P4，位于 `deki-esp32-integration`：SC2336 传感器，1024x600，每秒 30 帧，例如装有 Elecrow 摄像头模块的 [CrowPanel Advanced 9"](/zh/packages/elecrow-boards/)。

它将随 Deki 0.70 进入包管理器。源码及其 README 已经在 [GitHub](https://github.com/dekiengine/deki-camera) 上。
