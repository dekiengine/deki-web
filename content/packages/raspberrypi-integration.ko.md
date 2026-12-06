---
title: "deki-raspberrypi-integration"
card: "Pico SDK로 Raspberry Pi Pico용 게임을 빌드."
slug: "raspberrypi-integration"
category: "platform"
chip: "RP2040, RP2350"
summary: "Raspberry Pi 보드를 빌드 대상으로 제공합니다. RP2040과 RP2350용 Pico SDK입니다. Build는 게임과 데이터가 담긴 .uf2 하나를 만들고, Flash는 USB로 보드에 넣습니다."
repo: "https://github.com/dekiengine/deki-raspberrypi-integration"
status: "experimental"
depends:
  - deki-i2c
  - deki-spi
  - deki-gpio
  - deki-sdcard
cover: "/img/packages/raspberrypi-integration.png"
---
RP2040이나 RP2350을 쓰는 보드를 위한 Pico SDK입니다. Pico, Pico 2, 그리고 ClockworkPi PicoCalc(`deki-clockworkpi-boards`)처럼 이를 바탕으로 만든 보드가 대상입니다. 보드 패키지가 이 패키지를 함께 가져옵니다. 직접 만든 보드라면 이 패키지를 추가하고 `"framework": "pico"`로 플랫폼을 만드세요.

빌드 패널의 **Install**은 Arm GNU Toolchain, Pico SDK, TinyUSB, pioasm, picotool을 내려받고, 각각을 고정된 SHA-256으로 확인합니다.

**Build**는 엔진, 패키지, 게임을 프로그램 하나에 넣고, 게임 데이터는 플래시에서 프로그램 바로 뒤에 오는 파일 이미지로 묶습니다. 둘 다 `DekiGame.uf2` 하나에 들어가며, 빌드가 플래시가 얼마나 남았는지 알려 줍니다. 보드에서 데이터는 `F:/`이며 플래시에서 바로 읽고, 저장 데이터는 SD 카드의 `S:/`에 들어갑니다.

**Flash**는 BOOTSEL 모드인 Pico에 `.uf2`를 복사하거나, 이미 Deki 게임이 돌고 있는 Pico를 USB 시리얼 포트로 BOOTSEL 모드로 재시작한 뒤 플래시합니다. BOOTSEL 버튼을 손으로 누르고 있어야 하는 것은 완전히 새 Pico뿐입니다.

I2C, SPI(긴 쓰기에는 DMA), GPIO, SD 카드가 모두 동작하며, SD 카드는 자체 FAT32 코드로 읽고 씁니다. 아직 안 되는 것은 두 번째 코어로 프레임 보내기, deki-audio, 플래시에 저장하기, exFAT 카드, Windows 외의 호스트에서 쓰는 툴체인입니다. 지금까지 실행해 본 것은 RP2040뿐입니다. 자세한 내용은 [deki-raspberrypi-integration 레퍼런스](https://dekiengine.github.io/deki-raspberrypi-integration/ko/)에 있습니다.
