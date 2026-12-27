---
title: "deki-elecrow-boards"
card: "Build games for the Elecrow CrowPanel Advanced 9\" ESP32-P4."
slug: "elecrow-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Elecrow boards as build targets: the CrowPanel Advanced 9\" with an ESP32-P4, a 1024x600 MIPI-DSI screen, touch and WiFi."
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
Install the package and the board appears in the Build panel. Choosing it copies it into your project with a boot scene that brings the screen and touch up. The copy is yours to edit, and the Build panel says when the package has an update for it.

| Target | Board | Display | Touch |
| --- | --- | --- | --- |
| `elecrow_crowpanel_advanced_9_p4` | CrowPanel Advanced 9" ESP32-P4 | 1024x600, MIPI-DSI, through `deki-display` | GT911, through `deki-display` |

The ESP32-P4 runs at 360 MHz with 32 MB of PSRAM. The game draws strips in internal RAM, and DMA copies each into one of three frame buffers while the next is drawn, so it never waits for the panel. A full-screen gradient runs at 56 fps, the panel's own refresh.

WiFi comes from the board's ESP32-C6 over SDIO. A game that uses `deki-wifi` gets Espressif's `esp_hosted` built in, and works with the firmware the C6 ships with.

The SD card (`deki-sdcard`), the speaker (`deki-audio`) and the camera module Elecrow sells for the board (`deki-camera`) work too. Not set up yet: the microphone, Bluetooth, the wireless module slot and the battery. Pins, timing and the panel's start-up come from Elecrow's own examples. Details are in the [README](https://github.com/dekiengine/deki-elecrow-boards#readme).
