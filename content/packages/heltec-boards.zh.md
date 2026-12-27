---
title: "deki-heltec-boards"
card: "为 Heltec Vision Master T190 构建游戏。"
slug: "heltec-boards"
category: "platform"
chip: "ESP32-S3"
summary: "把 Heltec 的板子作为构建目标：Vision Master T190，一块带 1.9 英寸 320x170 屏幕、两个按键和 SX1262 LoRa 无线电的 ESP32-S3。"
repo: "https://github.com/dekiengine/deki-heltec-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-spi
  - deki-lora
cover: "/img/packages/heltec-boards.png"
---
安装这个包后，开发板就会出现在构建面板中。选择它会把它复制到你的项目中，并带有一个启动场景，用来启动屏幕、按键和无线电。这份副本你可以随意编辑，当包为它提供更新时，构建面板会提示。

| 目标 | 板子 | 显示屏 | 按键 | 无线电 |
| --- | --- | --- | --- | --- |
| `heltec_vision_master_t190` | Vision Master T190 (HT-VMT190) | 320x170 ST7789V3，SPI，通过 `deki-display` | BOOT 和 USER 作为 Tab 和 Enter，通过 `deki-input` | SX1262 LoRa，通过 `deki-lora` |

屏幕以 60 fps 运行。无线电默认在 EU 868 MHz 频段启动，请在启动场景中设置你所在地区的频率。游戏可以用 `deki-lora` 收发，比如像[这个视频](https://youtube.com/shorts/COoRheENYwQ)里那样与附近的 Meshtastic 节点通信。

尚未设置：电池电量读取。引脚来自 Heltec 自己的原理图。详情见 [README](https://github.com/dekiengine/deki-heltec-boards#readme)。
