---
title: "deki-raspberrypi-integration"
card: "Build games for the Raspberry Pi Pico with the Pico SDK."
slug: "raspberrypi-integration"
category: "platform"
chip: "RP2040, RP2350"
summary: "Raspberry Pi boards as build targets: the Pico SDK for the RP2040 and RP2350. Build makes one .uf2 with the game and its data, and Flash puts it on the board over USB."
repo: "https://github.com/dekiengine/deki-raspberrypi-integration"
status: "experimental"
depends:
  - deki-i2c
  - deki-spi
  - deki-gpio
  - deki-sdcard
cover: "/img/packages/raspberrypi-integration.png"
---
The Pico SDK for boards with an RP2040 or RP2350: the Pico, the Pico 2 and boards built on them, such as the ClockworkPi PicoCalc (`deki-clockworkpi-boards`). A board package brings it. For a board of your own, add it and make a platform with `"framework": "pico"`.

**Install** in the Build panel downloads the Arm GNU Toolchain, the Pico SDK, TinyUSB, pioasm and picotool, and checks each against its pinned SHA-256.

**Build** puts the engine, the packages and the game into one program, and packs the game's data into a file image on the flash right after it. Both go into one `DekiGame.uf2`, and the build says how much flash is left. On the board the data is `F:/`, read straight out of flash, and saves go on the SD card as `S:/`.

**Flash** copies the `.uf2` onto a Pico in BOOTSEL mode, or restarts a Pico already running a Deki game into BOOTSEL over its USB serial port and then flashes it. Only a brand new Pico needs the BOOTSEL button held by hand.

The I2C, SPI (with DMA for long writes), GPIO and the SD card all work, with our own FAT32 code. Not done yet: a second core sending frames, deki-audio, saves in flash, exFAT cards, and hosts other than Windows for the toolchain. Only the RP2040 has run so far. Details are in the [deki-raspberrypi-integration reference](https://dekiengine.github.io/deki-raspberrypi-integration/).
