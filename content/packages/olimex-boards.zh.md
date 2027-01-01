---
title: "deki-olimex-boards"
card: "为 Olimex ESP32-P4-PC 构建。"
slug: "olimex-boards"
category: "platform"
chip: "ESP32-P4"
summary: "把 Olimex 的板子作为构建目标：ESP32-P4-PC，一块带 HDMI、四个 USB 口、以太网和音频的开源硬件 ESP32-P4 开发板。"
repo: "https://github.com/dekiengine/deki-olimex-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-i2c
  - deki-sdcard
  - deki-audio
  - deki-i2s
cover: "/img/packages/olimex-boards.png"
---
安装这个包后，开发板就会出现在构建面板中。选择它会把它复制到你的项目中，并带有一个启动场景，用来启动 HDMI 画面、USB 口、声音和 BOOT 按键。这份副本你可以随意编辑，当包为它提供更新时，构建面板会提示。

| 目标 | 板子 | 显示 | 输入 |
| --- | --- | --- | --- |
| `olimex_esp32_p4_pc` | ESP32-P4-PC | HDMI，1280x720，24 位色，通过 `deki-display` | USB 键盘和鼠标、BOOT 按键，通过 `deki-input` |

可以在[开发板的地图](/play/olimex/)里看到它的效果，它也能在浏览器里运行：点击一个元件，它真实的线路就会亮起。[项目](https://github.com/dekiengine/olimex-board-explorer)是公开的。

以太网通过 [deki-ethernet](/zh/packages/ethernet/) 使用，它和 BOOT 按键共用一个引脚，只能二选一。还没有测试过：插着网线的以太网、真实的 microSD 卡和耳机。C 版的板子在大量绘制时可能会卡死，十秒后 Deki 会重启它。详情见 [README](https://github.com/dekiengine/deki-olimex-boards#readme)。
