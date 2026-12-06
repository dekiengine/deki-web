---
title: "deki-rtc"
card: "DS3231 時計で時刻を保ちます。"
slug: "rtc"
category: "peripheral"
summary: "リアルタイムクロックの周辺機器（ペリフェラル）。シーンコンポーネントから現在時刻を読み書きでき、DS3231（I²C）用のバックエンドを備えます。"
repo: "https://github.com/dekiengine/deki-rtc"
depends:
  - deki-i2c
chip: "DS3231"
bus: "I²C"
cover: "/img/packages/rtc.png"
---
リアルタイムクロックをシーンのコンポーネントとして使えます。時刻の読み取りと設定ができます。`DS3231RTCComponent` は I&sup2;C 経由で DS3231 と通信し、`SystemClockRTCComponent` はコンピューターの時計を読むので、シーンはエディターの中でもそのまま動きます。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-rtc リファレンス](https://dekiengine.github.io/deki-rtc/ja/) にあります。
