---
title: "deki-heltec-boards"
card: "Build games for the Heltec Vision Master T190."
slug: "heltec-boards"
category: "platform"
chip: "ESP32-S3"
summary: "Heltec boards as build targets: the Vision Master T190, an ESP32-S3 with a 1.9\" 320x170 screen, two buttons and an SX1262 LoRa radio."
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
Install the package and the board appears in the Build panel. Choosing it copies it into your project with a boot scene that brings the screen, the buttons and the radio up. The copy is yours to edit, and the Build panel says when the package has an update for it.

| Target | Board | Display | Buttons | Radio |
| --- | --- | --- | --- | --- |
| `heltec_vision_master_t190` | Vision Master T190 (HT-VMT190) | 320x170 ST7789V3, SPI, through `deki-display` | BOOT and USER as Tab and Enter, through `deki-input` | SX1262 LoRa, through `deki-lora` |

The screen runs at 60 fps. The radio starts on the EU 868 MHz band; set the frequency for your region in the boot scene. A game can send and receive on it with `deki-lora`, for example to talk to Meshtastic nodes nearby, as in [this video](https://youtube.com/shorts/COoRheENYwQ).

Not set up yet: the battery reading. Pins come from Heltec's own schematic. Details are in the [README](https://github.com/dekiengine/deki-heltec-boards#readme).
