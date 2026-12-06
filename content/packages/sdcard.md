---
title: "deki-sdcard"
card: "Load assets from an SD card while the game runs."
slug: "sdcard"
category: "bus"
summary: "SD card support. Mounts the card so the asset manager can stream from it at runtime."
repo: "https://github.com/dekiengine/deki-sdcard"
cover: "/img/packages/sdcard.png"
---
Put an `SDCardComponent` in the boot scene with the card's pins (SDMMC or SPI) and the card mounts at boot, so assets can stream from it while the game runs. On the desktop the same reads go to the normal file system.

Every component it adds, every exported property and its changelog are in
the [deki-sdcard reference](https://dekiengine.github.io/deki-sdcard/).
