---
title: "deki-lovyangfx-integration"
card: "Screens and touch through LovyanGFX."
slug: "lovyangfx-integration"
category: "platform"
summary: "Embedded display and touch via LovyanGFX 1.2.29. Drives common SPI/parallel TFTs and an FT6336U capacitive touch panel."
repo: "https://github.com/dekiengine/deki-lovyangfx-integration"
depends:
  - deki-i2c
  - LovyanGFX 1.2.29 (external, FreeBSD)
cover: "/img/packages/lovyangfx-integration.png"
deprecated: true
replacedBy: "deki-display"
---
**Deprecated: use [deki-display](/packages/display/).** This package gets no more releases after 0.50. deki-display drives the common screens and touch controllers itself, with tear-free frames and no external library; a screen it does not know yet is added to deki-display. This package's README says how to move.

Display and touch for embedded boards through LovyanGFX (1.2.29, FreeBSD licence), which covers most of the small SPI and 8-bit parallel screens found on ESP32 boards.

Every component it adds, every exported property and its changelog are in
the [deki-lovyangfx-integration reference](https://dekiengine.github.io/deki-lovyangfx-integration/).
