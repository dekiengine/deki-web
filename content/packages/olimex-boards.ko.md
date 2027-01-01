---
title: "deki-olimex-boards"
card: "Olimex ESP32-P4-PC용으로 빌드합니다."
slug: "olimex-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Olimex 보드를 빌드 타겟으로 제공합니다. HDMI, USB 포트 4개, 이더넷, 오디오를 갖춘 오픈 하드웨어 ESP32-P4 보드, ESP32-P4-PC입니다."
repo: "https://github.com/dekiengine/deki-olimex-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-i2c
  - deki-sdcard
  - deki-audio
  - deki-i2s
cover: "/img/packages/olimex-boards.png"
---
패키지를 설치하면 빌드 패널에 보드가 나타납니다. 보드를 고르면 HDMI 화면, USB 포트, 소리, BOOT 버튼을 켜는 부트 씬과 함께 프로젝트로 복사됩니다. 복사본은 자유롭게 편집할 수 있고, 패키지에 그 보드의 업데이트가 있으면 빌드 패널이 알려 줍니다.

| 타겟 | 보드 | 디스플레이 | 입력 |
| --- | --- | --- | --- |
| `olimex_esp32_p4_pc` | ESP32-P4-PC | HDMI, 1280x720, 24비트 색상, `deki-display`를 통해 | USB 키보드와 마우스, BOOT 버튼, `deki-input`을 통해 |

[보드의 지도](/play/olimex/)에서 동작하는 모습을 볼 수 있습니다. 브라우저에서도 돌아가며, 부품을 클릭하면 실제 배선이 켜집니다. [프로젝트](https://github.com/dekiengine/olimex-board-explorer)는 공개되어 있습니다.

이더넷은 [deki-ethernet](/ko/packages/ethernet/)으로 씁니다. BOOT 버튼과 같은 핀을 쓰므로 둘 중 하나만 쓸 수 있습니다. 아직 시험하지 못한 것: 케이블을 꽂은 이더넷, 실제 microSD 카드, 헤드폰. Rev C 보드는 그리기가 많으면 멈출 수 있으며, 10초 뒤 Deki가 다시 시작합니다. 자세한 내용은 [README](https://github.com/dekiengine/deki-olimex-boards#readme)에 있습니다.
