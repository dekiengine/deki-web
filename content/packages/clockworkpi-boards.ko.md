---
title: "deki-clockworkpi-boards"
card: "ClockworkPi PicoCalc에 게임을 빌드하고 SD 카드로 설치."
slug: "clockworkpi-boards"
category: "platform"
chip: "RP2040"
summary: "Raspberry Pi Pico를 꽂은 ClockworkPi PicoCalc를 빌드 대상으로 제공합니다. Build는 게임과 데이터가 담긴 DekiGame.bin 하나를 만들고, SD 카드의 firmware 폴더에 복사한 뒤 PicoCalc 부팅 메뉴에서 고릅니다."
repo: "https://github.com/dekiengine/deki-clockworkpi-boards"
status: "experimental"
depends:
  - deki-raspberrypi-integration
  - deki-display
  - deki-input
cover: "/img/packages/clockworkpi-boards.png"
---
빌드 패널에서 **ClockworkPi PicoCalc (Pico)** 대상을 고르세요. **Build**는 게임과 데이터를 담은 `DekiGame.bin` 하나를 만듭니다. 그것을 PicoCalc SD 카드의 `firmware` 폴더에 복사한 뒤, PicoCalc가 켜질 때 나오는 부팅 메뉴에서 고르세요. PicoCalc는 ClockworkPi가 제공해 주었습니다.

| 대상 | 장치 | 화면 | 입력 |
| --- | --- | --- | --- |
| `picocalc_pico` | ClockworkPi PicoCalc, Raspberry Pi Pico 또는 Pico H | 320x320, SPI, 띠 단위로 그림 | 키보드를 키로, `deki-input`을 통해 |

Pico의 RAM은 264 KB인데 프레임 전체는 200 KB가 필요하므로, 프레임은 몇 줄씩 띠 단위로 그려서 보내고, 바뀐 줄만 보냅니다. 부트 씬이 화면, 키보드, 두 백라이트, 배터리 읽기, SD 카드를 기동합니다.

게임 코드는 화면과 키보드의 백라이트를 정하고, 배터리 잔량과 충전 중인지를 읽고, PicoCalc의 전원을 끌 수 있습니다. 모두 느린 버스에 있는 키보드 컨트롤러를 거치므로, 한 프레임에서 묻고 나중 프레임에서 답을 받으며, 프레임을 붙잡아 두는 일은 없습니다.

Pico 자체(빌드, 버스, SD 카드)는 `deki-raspberrypi-integration`이 맡습니다. 아직 안 되는 것은 deki-audio를 통한 소리, 메인보드의 8 MB PSRAM, Pico 2 같은 소켓의 다른 모듈입니다. 자세한 내용은 [deki-clockworkpi-boards 레퍼런스](https://dekiengine.github.io/deki-clockworkpi-boards/ko/)에 있습니다.
