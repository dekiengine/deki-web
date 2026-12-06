---
title: "deki-imu"
card: "LSM6DS3 で動きと歩数を。"
slug: "imu"
category: "peripheral"
summary: "ハードウェア歩数計を備えた 6 軸 IMU（加速度センサー + ジャイロスコープ）。I²C で接続する LSM6DS3。"
repo: "https://github.com/dekiengine/deki-imu"
depends:
  - deki-i2c
chip: "LSM6DS3"
bus: "I²C"
cover: "/img/packages/imu.png"
---
モーションセンサーをシーンのコンポーネントとして使えます。3 軸の加速度と 3 軸の回転に加えて、チップ自身が数える歩数計があります。`LSM6DS3IMUComponent` が I&sup2;C 経由で LSM6DS3 を読みます。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-imu リファレンス](https://dekiengine.github.io/deki-imu/ja/)にあります。
