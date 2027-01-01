---
title: "deki-ethernet"
card: "게임에서 쓰는 유선 네트워크."
slug: "ethernet"
category: "bus"
summary: "유선 네트워크. 보드의 이더넷 포트를 켜는 부트 단계와, 게임에서 읽는 케이블 상태, 주소, 속도를 제공합니다."
repo: "https://github.com/dekiengine/deki-ethernet"
status: "experimental"
cover: "/img/packages/ethernet.png"
---
게임에서 쓰는 유선 네트워크입니다. 보드의 부트 씬에 **Ethernet** 컴포넌트를 추가하면 케이블이 꽂혀 있는지, 어떤 주소를 받았는지, 연결 속도가 얼마인지 코드에서 알 수 있습니다. 시작할 때 케이블을 기다리지 않으며, 게임이 도는 동안 꽂고 뺄 수 있습니다. 연결되면 [deki-http](/ko/packages/http/)는 따로 할 일 없이 유선으로 통신합니다.

이 패키지는 인터페이스입니다. 드라이버는 `deki-esp32-integration`에 있으며, 이더넷 칩이 RMII로 연결된 ESP32-P4 보드에서 쓸 수 있습니다. [Olimex ESP32-P4-PC](/ko/packages/olimex-boards/)의 칩으로 동작시켜 보았지만, 케이블을 꽂은 상태로는 아직 시험하지 못했습니다. 써 보셨다면 [결과를 알려 주세요](https://github.com/dekiengine/deki-editor/issues).

아직 없는 것: 고정 주소, 초기 ESP32, W5500 같은 SPI 칩.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-ethernet 레퍼런스](https://dekiengine.github.io/deki-ethernet/ko/)에 있습니다.
