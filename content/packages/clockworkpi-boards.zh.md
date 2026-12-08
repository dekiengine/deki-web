---
title: "deki-clockworkpi-boards"
card: "为 ClockworkPi PicoCalc 构建游戏，并从 SD 卡运行。"
slug: "clockworkpi-boards"
category: "platform"
chip: "RP2040"
summary: "将装有 Raspberry Pi Pico 的 ClockworkPi PicoCalc 作为构建目标。Build 生成一个包含游戏及其数据的 DekiGame.bin，把它复制到 SD 卡的 firmware 文件夹，再在 PicoCalc 的启动菜单里选择它。"
repo: "https://github.com/dekiengine/deki-clockworkpi-boards"
status: "experimental"
depends:
  - deki-raspberrypi-integration
  - deki-display
  - deki-input
cover: "/img/packages/clockworkpi-boards.png"
---
在构建面板中选择 **ClockworkPi PicoCalc (Pico)**。**Build** 生成一个包含游戏及其数据的 `DekiGame.bin`。把它复制到 PicoCalc 的 SD 卡中的 `firmware` 文件夹，再在 PicoCalc 开机时的启动菜单里选择它。PicoCalc 由 ClockworkPi 提供。

| 目标 | 设备 | 屏幕 | 输入 |
| --- | --- | --- | --- |
| `picocalc_pico` | ClockworkPi PicoCalc，Raspberry Pi Pico 或 Pico H | 320x320，SPI，分条带绘制 | 键盘作为按键，通过 `deki-input` |

Pico 有 264 KB RAM，而一整帧需要 200 KB，所以每一帧按一条条行带绘制和发送，并且只发送有变化的行。启动场景会启动屏幕、键盘、两个背光、电池读数和 SD 卡。

游戏代码可以设置屏幕和键盘的背光，读取电量和是否在充电，以及关闭 PicoCalc 的电源。这些操作都要经过一条慢速总线上的键盘控制器，所以在一帧中发出请求，在之后的某一帧得到回应，从不拖住任何一帧。

Pico 本身（构建、总线、SD 卡）由 `deki-raspberrypi-integration` 负责。尚未完成：通过 deki-audio 播放声音、主板上的 8 MB PSRAM，以及插槽中的其他模块，例如 Pico 2。详情见 [deki-clockworkpi-boards 参考文档](https://dekiengine.github.io/deki-clockworkpi-boards/zh/)。
