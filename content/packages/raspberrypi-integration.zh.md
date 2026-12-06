---
title: "deki-raspberrypi-integration"
card: "用 Pico SDK 为 Raspberry Pi Pico 构建游戏。"
slug: "raspberrypi-integration"
category: "platform"
chip: "RP2040, RP2350"
summary: "将 Raspberry Pi 开发板作为构建目标：用于 RP2040 和 RP2350 的 Pico SDK。Build 生成一个包含游戏及其数据的 .uf2，Flash 通过 USB 把它写入开发板。"
repo: "https://github.com/dekiengine/deki-raspberrypi-integration"
status: "experimental"
depends:
  - deki-i2c
  - deki-spi
  - deki-gpio
  - deki-sdcard
cover: "/img/packages/raspberrypi-integration.png"
---
面向搭载 RP2040 或 RP2350 的开发板的 Pico SDK：Pico、Pico 2，以及基于它们的开发板，例如 ClockworkPi PicoCalc（`deki-clockworkpi-boards`）。开发板包会把它一起带进来。如果是你自己的开发板，请添加这个包，并创建一个带 `"framework": "pico"` 的平台。

构建面板中的 **Install** 会下载 Arm GNU Toolchain、Pico SDK、TinyUSB、pioasm 和 picotool，并用固定的 SHA-256 逐一校验。

**Build** 把引擎、各个包和游戏放进同一个程序，并把游戏数据打包成一个文件镜像，紧接在程序后面放在闪存上。两者都放进同一个 `DekiGame.uf2`，构建会显示闪存还剩多少。在开发板上，数据是 `F:/`，直接从闪存读取，存档以 `S:/` 保存在 SD 卡上。

**Flash** 把 `.uf2` 复制到处于 BOOTSEL 模式的 Pico 上；如果 Pico 正在运行 Deki 游戏，就通过它的 USB 串口让它重启进入 BOOTSEL，然后再写入。只有全新的 Pico 才需要手动按住 BOOTSEL 按钮。

I2C、SPI（长写入使用 DMA）、GPIO 和 SD 卡都能用，SD 卡用的是我们自己的 FAT32 代码。尚未完成：用第二个核心发送帧、deki-audio、在闪存中存档、exFAT 卡，以及 Windows 以外的工具链主机。目前只在 RP2040 上运行过。详情见 [deki-raspberrypi-integration 参考文档](https://dekiengine.github.io/deki-raspberrypi-integration/zh/)。
