---
title: "deki-rtc"
card: "Keep the time with a DS3231 clock."
slug: "rtc"
category: "peripheral"
summary: "Real-time clock peripheral. Read and write wall-clock time from a scene component, with a DS3231 (I²C) backend."
repo: "https://github.com/dekiengine/deki-rtc"
depends:
  - deki-i2c
chip: "DS3231"
bus: "I²C"
cover: "/img/packages/rtc.png"
---
A real-time clock as a scene component: read the time and set it. `DS3231RTCComponent` talks to a DS3231 over I&sup2;C, and `SystemClockRTCComponent` reads the computer's clock, so the scene keeps working in the editor.

Every component it adds, every exported property and its changelog are in
the [deki-rtc reference](https://dekiengine.github.io/deki-rtc/).
