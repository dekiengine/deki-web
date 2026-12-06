---
title: "deki-spi"
card: "화면, SD 카드, 무선이 함께 쓰는 SPI 버스."
slug: "spi"
category: "bus"
summary: "SPI 버스와 그 위의 장치. 부팅 단계에서 버스를 한 번 시작하면 디스플레이, SD 카드, 무선 장치가 이를 공유합니다."
repo: "https://github.com/dekiengine/deki-spi"
bus: "SPI"
cover: "/img/packages/spi.png"
---
버스와 그 위의 장치로 `IDekiSPI`를 구현합니다. `SPIBusComponent`는 핀으로 버스 하나를 시작하는 부팅 단계이며, 그 위의 각 장치는 자기만의 칩 셀렉트, 클럭, 모드로 이 버스를 공유합니다. 장치는 쓰기보다 느린 클럭으로 읽을 수 있고, 핀 하나로 데이터가 양방향으로 오가는 3선식 버스도 쓸 수 있습니다. 백엔드는 플랫폼 패키지가 제공하며, ESP32에서는 `deki-esp32-integration`입니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-spi 레퍼런스](https://dekiengine.github.io/deki-spi/ko/)에 있습니다.
