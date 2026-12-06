---
title: "deki-ble"
card: "Bluetooth Low Energy 기기와 통신합니다."
slug: "ble"
category: "bus"
summary: "Bluetooth Low Energy 추상화. BLE 페리페럴과 센트럴을 위한 엔진 측 인터페이스."
repo: "https://github.com/dekiengine/deki-ble"
cover: "/img/packages/ble.png"
---
게임에서 쓰는 Bluetooth Low Energy입니다. 스캔, 광고, GATT 서버, 연결을 다룹니다. 이 패키지는 코드가 호출하는 인터페이스이고, 그 뒤는 플랫폼 패키지가 채웁니다. ESP32에서는 ESP-IDF의 BLE 스택, 데스크톱에서는 운영체제의 것입니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-ble 레퍼런스](https://dekiengine.github.io/deki-ble/ko/)에 있습니다.
