---
title: "deki-i2c"
card: "One I²C bus, shared by every sensor on it."
slug: "i2c"
category: "bus"
summary: "I²C bus support. Configure the bus once on the board; peripheral packages (RTC, IMU, touch) share it."
repo: "https://github.com/dekiengine/deki-i2c"
bus: "I²C"
cover: "/img/packages/i2c.png"
---
Put an `I2CBusComponent` in the boot scene and set the bus's pins, frequency and pull-ups. The bus starts once, and every peripheral on it (a clock, a motion sensor, a touch panel) shares it.

Every component it adds, every exported property and its changelog are in
the [deki-i2c reference](https://dekiengine.github.io/deki-i2c/).
