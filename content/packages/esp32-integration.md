---
title: "deki-esp32-integration"
card: "Run Deki on the ESP32: SD card, files and serial."
slug: "esp32-integration"
category: "platform"
chip: "ESP32-S3, ESP32-P4"
summary: "ESP32 platform HAL: SD card via ESP-IDF SDMMC, FATFS filesystem, serial commands, memory and filesystem setup."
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
What an ESP32 needs before the engine can start: memory and file system setup, the SD card through ESP-IDF's SDMMC driver with FATFS, and serial commands.

Every component it adds, every exported property and its changelog are in
the [deki-esp32-integration reference](https://dekiengine.github.io/deki-esp32-integration/).
