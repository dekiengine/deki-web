---
title: "deki-rtc"
card: "DS3231 시계로 시간을 지킵니다."
slug: "rtc"
category: "peripheral"
summary: "실시간 시계 주변 장치. 씬 컴포넌트에서 현재 시각을 읽고 쓰며, DS3231(I²C) 백엔드를 제공합니다."
repo: "https://github.com/dekiengine/deki-rtc"
depends:
  - deki-i2c
chip: "DS3231"
bus: "I²C"
cover: "/img/packages/rtc.png"
---
실시간 시계를 장면 컴포넌트로 씁니다. 시간을 읽고 맞출 수 있습니다. `DS3231RTCComponent`는 I&sup2;C로 DS3231과 통신하고, `SystemClockRTCComponent`는 컴퓨터의 시계를 읽으므로 장면이 에디터에서도 그대로 동작합니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-rtc 레퍼런스](https://dekiengine.github.io/deki-rtc/ko/)에 있습니다.
