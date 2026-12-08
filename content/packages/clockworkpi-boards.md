---
title: "deki-clockworkpi-boards"
card: "Build games for the ClockworkPi PicoCalc and run them from its SD card."
slug: "clockworkpi-boards"
category: "platform"
chip: "RP2040"
summary: "The ClockworkPi PicoCalc with a Raspberry Pi Pico as a build target. Build makes one DekiGame.bin with the game and its data: copy it into the firmware folder on the SD card and pick it in the PicoCalc's boot menu."
repo: "https://github.com/dekiengine/deki-clockworkpi-boards"
status: "experimental"
depends:
  - deki-raspberrypi-integration
  - deki-display
  - deki-input
cover: "/img/packages/clockworkpi-boards.png"
---
Pick **ClockworkPi PicoCalc (Pico)** in the Build panel. **Build** makes one `DekiGame.bin` that holds the game and its data. Copy it into the `firmware` folder on the PicoCalc's SD card, then pick it in the boot menu the PicoCalc starts with. The PicoCalc was provided by ClockworkPi.

| Target | Device | Screen | Input |
| --- | --- | --- | --- |
| `picocalc_pico` | ClockworkPi PicoCalc, Raspberry Pi Pico or Pico H | 320x320 on SPI, drawn in strips | The keyboard, as keys through `deki-input` |

The Pico has 264 KB of RAM and a whole frame would take 200 KB, so frames are drawn and sent a strip of rows at a time, and only the rows that changed are sent. The boot scene brings up the screen, the keyboard, both backlights, the battery reading and the SD card.

Game code can set the screen and keyboard backlights, read the battery and whether it is charging, and power the PicoCalc off. Each of those goes through the keyboard controller on a slow bus, so it is asked in one frame and answered in a later one, and never holds a frame up.

The Pico itself (the build, the buses, the SD card) is `deki-raspberrypi-integration`. Not done yet: sound through deki-audio, the 8 MB PSRAM on the mainboard, and other modules in the socket such as the Pico 2. Details are in the [deki-clockworkpi-boards reference](https://dekiengine.github.io/deki-clockworkpi-boards/).
