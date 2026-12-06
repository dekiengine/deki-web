---
title: "deki-imu"
card: "用 LSM6DS3 检测运动和计步。"
slug: "imu"
category: "peripheral"
summary: "6 轴 IMU（加速度计 + 陀螺仪），带硬件计步器。通过 I²C 连接 LSM6DS3。"
repo: "https://github.com/dekiengine/deki-imu"
depends:
  - deki-i2c
chip: "LSM6DS3"
bus: "I²C"
cover: "/img/packages/imu.png"
---
把运动传感器当作场景组件来用：三轴加速度、三轴旋转，外加芯片自己计数的计步器。`LSM6DS3IMUComponent` 通过 I&sup2;C 读取 LSM6DS3。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-imu 参考文档](https://dekiengine.github.io/deki-imu/zh/) 中。
