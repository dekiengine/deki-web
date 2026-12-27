---
title: "deki-esp32-integration"
card: "ESP32에서 Deki를: SD 카드, 파일, 시리얼."
slug: "esp32-integration"
category: "platform"
chip: "ESP32-S3, ESP32-P4"
summary: "ESP32 플랫폼 HAL: ESP-IDF SDMMC를 통한 SD 카드, FATFS 파일 시스템, 시리얼 명령, 메모리 및 파일 시스템 설정."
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
엔진이 시작되기 전에 ESP32에 필요한 것을 준비합니다. 메모리와 파일 시스템 설정, ESP-IDF의 SDMMC 드라이버와 FATFS를 통한 SD 카드, 그리고 시리얼 명령입니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-esp32-integration 레퍼런스](https://dekiengine.github.io/deki-esp32-integration/ko/)에 있습니다.
