---
title: "deki-elecrow-boards"
card: "Elecrow CrowPanel Advanced 9\" ESP32-P4용 게임을 빌드."
slug: "elecrow-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Elecrow 보드를 빌드 대상으로 제공합니다. ESP32-P4, 1024x600 MIPI-DSI 화면, 터치, WiFi를 갖춘 CrowPanel Advanced 9\"입니다."
repo: "https://github.com/dekiengine/deki-elecrow-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-i2c
  - deki-gpio
  - deki-sdcard
  - deki-audio
  - deki-i2s
  - deki-camera
cover: "/img/packages/elecrow-boards.png"
---
패키지를 설치하면 빌드 패널에 보드가 나타납니다. 보드를 고르면 화면과 터치를 기동하는 부트 씬과 함께 프로젝트에 복사됩니다. 복사본은 자유롭게 편집할 수 있고, 패키지에 업데이트가 있으면 빌드 패널이 알려 줍니다.

| 대상 | 보드 | 디스플레이 | 터치 |
| --- | --- | --- | --- |
| `elecrow_crowpanel_advanced_9_p4` | CrowPanel Advanced 9" ESP32-P4 | 1024x600, MIPI-DSI, `deki-display`를 통해 | GT911, `deki-display`를 통해 |

ESP32-P4는 360 MHz로 돌고 PSRAM이 32 MB입니다. 게임은 내부 RAM에서 띠를 그리고, 다음 띠를 그리는 동안 DMA가 그린 띠를 세 개의 프레임 버퍼 중 하나로 복사하므로, 패널을 기다리는 일이 없습니다. 전체 화면 그라디언트가 패널 고유의 주사율인 56 fps로 돌아갑니다.

WiFi는 보드의 ESP32-C6가 SDIO로 제공합니다. `deki-wifi`를 쓰는 게임에는 Espressif의 `esp_hosted`가 내장되며, C6에 출하 때 들어 있는 펌웨어로 동작합니다.

SD 카드(`deki-sdcard`), 스피커(`deki-audio`), Elecrow가 판매하는 카메라 모듈(`deki-camera`)도 동작합니다. 아직 설정하지 않은 것은 마이크, Bluetooth, 무선 모듈 슬롯, 배터리입니다. 핀, 타이밍, 패널의 시작 순서는 Elecrow의 예제에서 가져왔습니다. 자세한 내용은 [README](https://github.com/dekiengine/deki-elecrow-boards#readme)에 있습니다.
