---
title: "deki-wifi"
card: "Wi-Fi에 연결하고 상태를 알려 줍니다."
slug: "wifi"
category: "bus"
summary: "Wi-Fi 추상화. 연결, 연결 해제, 상태 보고를 제공하며, 실제 백엔드는 플랫폼 통합 패키지가 제공합니다."
repo: "https://github.com/dekiengine/deki-wifi"
cover: "/img/packages/wifi.png"
---
게임에서 쓰는 Wi-Fi입니다. 연결, 연결 해제, 상태 확인, 액세스 포인트 스캔을 할 수 있습니다. 이 패키지는 코드가 호출하는 인터페이스이고, 그 뒤는 플랫폼 패키지가 채웁니다. ESP32에서는 ESP-IDF, 데스크톱에서는 운영체제입니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-wifi 레퍼런스](https://dekiengine.github.io/deki-wifi/ko/)에 있습니다.
