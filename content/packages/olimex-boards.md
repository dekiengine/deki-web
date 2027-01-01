---
title: "deki-olimex-boards"
card: "Build for the Olimex ESP32-P4-PC."
slug: "olimex-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Olimex boards as build targets: the ESP32-P4-PC, an open-hardware ESP32-P4 board with HDMI, four USB ports, Ethernet and sound."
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
Install the package and the board appears in the Build panel. Choosing it copies it into your project with a boot scene that brings the HDMI picture, the USB ports, the sound and the BOOT button up. The copy is yours to edit, and the Build panel says when the package has an update for it.

| Target | Board | Display | Input |
| --- | --- | --- | --- |
| `olimex_esp32_p4_pc` | ESP32-P4-PC | HDMI, 1280x720 in 24-bit colour, through `deki-display` | USB keyboard and mouse, BOOT button, through `deki-input` |

See it at work in the [explorer of the board](/play/olimex/), which runs in your browser too: click a part and its real wires light up. [The project](https://github.com/dekiengine/olimex-board-explorer) is open.

Ethernet works through [deki-ethernet](/packages/ethernet/), instead of the BOOT button: they share a pin. Still to be tried: Ethernet with a cable, a real microSD card, and headphones. A revision C of the board can freeze under heavy drawing; Deki restarts it after ten seconds. Details are in the [README](https://github.com/dekiengine/deki-olimex-boards#readme).
