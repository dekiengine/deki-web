---
title: "deki-ethernet"
card: "A wired network for your game."
slug: "ethernet"
category: "bus"
summary: "A wired network: the boot step that starts a board's Ethernet port, and the port's cable, address and speed for the game."
repo: "https://github.com/dekiengine/deki-ethernet"
status: "experimental"
cover: "/img/packages/ethernet.png"
---
A wired network for your game. Add an **Ethernet** component to the board's boot scene, and your code can ask whether the cable is in, which address the device got and how fast the link is. The start does not wait for a cable: it can come and go while the game runs. Once it is connected, [deki-http](/packages/http/) goes over it with nothing more to do.

This package is the interface. The driver comes from `deki-esp32-integration`, for ESP32-P4 boards whose Ethernet chip is on RMII. It has run with the chip of the [Olimex ESP32-P4-PC](/packages/olimex-boards/), but not yet with a cable plugged in: if you try it, [tell me how it goes](https://github.com/dekiengine/deki-editor/issues).

Not there yet: a fixed address, the first ESP32, and chips on SPI such as the W5500.

Every component it adds, every exported property and its changelog are in
the [deki-ethernet reference](https://dekiengine.github.io/deki-ethernet/).
