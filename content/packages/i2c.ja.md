---
title: "deki-i2c"
card: "ひとつの I²C バスを、すべてのセンサーで共有。"
slug: "i2c"
category: "bus"
summary: "I²C バスのサポート。バスはボード上で一度だけ設定し、周辺機器パッケージ（RTC、IMU、タッチ）がそれを共有します。"
repo: "https://github.com/dekiengine/deki-i2c"
bus: "I²C"
cover: "/img/packages/i2c.png"
---
ブートシーンに `I2CBusComponent` を置き、バスのピン、周波数、プルアップを設定します。バスは一度だけ起動し、そこにつながるすべての周辺機器（時計、モーションセンサー、タッチパネル）が共有します。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-i2c リファレンス](https://dekiengine.github.io/deki-i2c/ja/)にあります。
