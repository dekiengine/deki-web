---
title: "deki-elecrow-boards"
card: "为 Elecrow CrowPanel Advanced 9\" ESP32-P4 构建游戏。"
slug: "elecrow-boards"
category: "platform"
chip: "ESP32-P4"
summary: "将 Elecrow 开发板作为构建目标：CrowPanel Advanced 9\"，搭载 ESP32-P4、1024x600 MIPI-DSI 屏幕、触摸和 WiFi。"
repo: "https://github.com/dekiengine/deki-elecrow-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-i2c
  - deki-gpio
  - deki-sdcard
  - deki-audio
  - deki-i2s
  - deki-camera
cover: "/img/packages/elecrow-boards.png"
---
安装这个包后，开发板就会出现在构建面板中。选择它会把它复制到你的项目中，并带有一个启动场景，用来启动屏幕和触摸。这份副本你可以随意编辑，当包为它提供更新时，构建面板会提示。

| 目标 | 开发板 | 显示屏 | 触摸 |
| --- | --- | --- | --- |
| `elecrow_crowpanel_advanced_9_p4` | CrowPanel Advanced 9" ESP32-P4 | 1024x600，MIPI-DSI，通过 `deki-display` | GT911，通过 `deki-display` |

ESP32-P4 以 360 MHz 运行，带 32 MB PSRAM。游戏在内部 RAM 中绘制条带，在绘制下一条的同时，DMA 把上一条复制到三个帧缓冲区之一，所以从不需要等待面板。全屏渐变以 56 fps 运行，也就是面板自身的刷新率。

WiFi 来自开发板上的 ESP32-C6，通过 SDIO 连接。使用 `deki-wifi` 的游戏会内置 Espressif 的 `esp_hosted`，并能配合 C6 出厂自带的固件工作。

SD 卡（`deki-sdcard`）、扬声器（`deki-audio`）和 Elecrow 出售的摄像头模块（`deki-camera`）也能用。尚未配置：麦克风、蓝牙、无线模块插槽和电池。引脚、时序和面板的启动流程来自 Elecrow 自己的示例。详情见 [README](https://github.com/dekiengine/deki-elecrow-boards#readme)。
