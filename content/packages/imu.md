---
title: "deki-imu"
card: "Motion and step counting from an LSM6DS3."
slug: "imu"
category: "peripheral"
summary: "6-axis IMU (accelerometer + gyroscope) with hardware pedometer. LSM6DS3 over I²C."
repo: "https://github.com/dekiengine/deki-imu"
depends:
  - deki-i2c
chip: "LSM6DS3"
bus: "I²C"
cover: "/img/packages/imu.png"
---
A motion sensor as a scene component: acceleration and rotation on three axes each, plus a step counter the chip keeps by itself. `LSM6DS3IMUComponent` reads an LSM6DS3 over I&sup2;C.

Every component it adds, every exported property and its changelog are in
the [deki-imu reference](https://dekiengine.github.io/deki-imu/).
