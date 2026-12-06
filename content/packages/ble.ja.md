---
title: "deki-ble"
card: "Bluetooth Low Energy のデバイスとつながります。"
slug: "ble"
category: "bus"
summary: "Bluetooth Low Energy の抽象化。BLE のペリフェラルとセントラルのための、エンジン側のインターフェースです。"
repo: "https://github.com/dekiengine/deki-ble"
cover: "/img/packages/ble.png"
---
ゲームで使う Bluetooth Low Energy です。スキャン、アドバタイズ、GATT サーバー、接続を扱えます。このパッケージはコードから呼ぶインターフェースで、その裏側はプラットフォームのパッケージが用意します。ESP32 では ESP-IDF の BLE スタック、デスクトップでは OS のものです。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-ble リファレンス](https://dekiengine.github.io/deki-ble/ja/)にあります。
