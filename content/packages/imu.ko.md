---
title: "deki-imu"
card: "LSM6DS3로 움직임과 걸음 수를."
slug: "imu"
category: "peripheral"
summary: "하드웨어 만보계를 갖춘 6축 IMU(가속도계 + 자이로스코프). I²C로 연결하는 LSM6DS3."
repo: "https://github.com/dekiengine/deki-imu"
depends:
  - deki-i2c
chip: "LSM6DS3"
bus: "I²C"
cover: "/img/packages/imu.png"
---
모션 센서를 장면 컴포넌트로 씁니다. 3축 가속도와 3축 회전, 그리고 칩이 스스로 세는 걸음 수 카운터가 있습니다. `LSM6DS3IMUComponent`가 I&sup2;C로 LSM6DS3을 읽습니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-imu 레퍼런스](https://dekiengine.github.io/deki-imu/ko/)에 있습니다.
