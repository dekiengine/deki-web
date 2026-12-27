---
title: "deki-esp32-integration"
card: "在 ESP32 上运行 Deki：SD 卡、文件和串口。"
slug: "esp32-integration"
category: "platform"
chip: "ESP32-S3, ESP32-P4"
summary: "ESP32 平台 HAL：通过 ESP-IDF SDMMC 使用 SD 卡、FATFS 文件系统、串口命令，以及内存和文件系统的设置。"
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
引擎启动之前 ESP32 需要的东西：内存和文件系统的设置、通过 ESP-IDF 的 SDMMC 驱动和 FATFS 使用 SD 卡，以及串口命令。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-esp32-integration 参考文档](https://dekiengine.github.io/deki-esp32-integration/zh/) 中。
