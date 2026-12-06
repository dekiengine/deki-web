---
title: "deki-i2c"
card: "하나의 I²C 버스를 모든 센서가 함께 씁니다."
slug: "i2c"
category: "bus"
summary: "I²C 버스 지원. 보드에서 버스를 한 번 설정하면 주변 장치 패키지(RTC, IMU, 터치)가 이를 공유합니다."
repo: "https://github.com/dekiengine/deki-i2c"
bus: "I²C"
cover: "/img/packages/i2c.png"
---
부트 장면에 `I2CBusComponent`를 놓고 버스의 핀, 주파수, 풀업을 설정합니다. 버스는 한 번만 시작되고, 거기에 연결된 모든 주변 장치(시계, 모션 센서, 터치 패널)가 함께 씁니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-i2c 레퍼런스](https://dekiengine.github.io/deki-i2c/ko/)에 있습니다.
