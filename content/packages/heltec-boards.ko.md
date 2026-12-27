---
title: "deki-heltec-boards"
card: "Heltec Vision Master T190용 게임을 빌드합니다."
slug: "heltec-boards"
category: "platform"
chip: "ESP32-S3"
summary: "Heltec 보드를 빌드 타겟으로 제공합니다. 1.9인치 320x170 화면, 버튼 두 개, SX1262 LoRa 무선을 갖춘 ESP32-S3, Vision Master T190입니다."
repo: "https://github.com/dekiengine/deki-heltec-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-spi
  - deki-lora
cover: "/img/packages/heltec-boards.png"
---
패키지를 설치하면 빌드 패널에 보드가 나타납니다. 보드를 고르면 화면, 버튼, 무선을 켜는 부트 씬과 함께 프로젝트로 복사됩니다. 복사본은 자유롭게 편집할 수 있고, 패키지에 그 보드의 업데이트가 있으면 빌드 패널이 알려 줍니다.

| 타겟 | 보드 | 디스플레이 | 버튼 | 무선 |
| --- | --- | --- | --- | --- |
| `heltec_vision_master_t190` | Vision Master T190 (HT-VMT190) | 320x170 ST7789V3, SPI, `deki-display`를 통해 | BOOT와 USER를 Tab과 Enter로, `deki-input`을 통해 | SX1262 LoRa, `deki-lora`를 통해 |

화면은 60fps로 동작합니다. 무선은 EU 868MHz 대역으로 시작하니, 지역에 맞는 주파수를 부트 씬에서 설정하세요. 게임은 `deki-lora`로 주고받을 수 있으며, 예를 들어 [이 영상](https://youtube.com/shorts/COoRheENYwQ)처럼 근처의 Meshtastic 노드와 통신할 수 있습니다.

아직 설정되지 않은 것: 배터리 잔량 읽기. 핀은 Heltec의 회로도를 따릅니다. 자세한 내용은 [README](https://github.com/dekiengine/deki-heltec-boards#readme)에 있습니다.
