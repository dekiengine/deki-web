---
title: "deki-esp32-integration"
card: "ESP32 で Deki を：SD カード、ファイル、シリアル。"
slug: "esp32-integration"
category: "platform"
chip: "ESP32-S3, ESP32-P4"
summary: "ESP32 用のプラットフォーム HAL：ESP-IDF の SDMMC による SD カード、FATFS ファイルシステム、シリアルコマンド、メモリとファイルシステムのセットアップ。"
repo: "https://github.com/dekiengine/deki-esp32-integration"
depends:
  - deki-wifi
  - deki-ble
  - deki-http
  - deki-i2s
  - deki-uart
  - deki-i2c
  - deki-sdcard
  - deki-rendering
  - fatfs (ESP-IDF)
  - sdmmc (ESP-IDF)
  - driver (ESP-IDF)
cover: "/img/packages/esp32-integration.png"
---
エンジンが起動する前に ESP32 が必要とするものをそろえます。メモリーとファイルシステムのセットアップ、ESP-IDF の SDMMC ドライバーと FATFS による SD カード、そしてシリアルコマンドです。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-esp32-integration リファレンス](https://dekiengine.github.io/deki-esp32-integration/ja/)にあります。
