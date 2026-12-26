---
title: "Deki 0.71: 더 부드러운 목록, 바로 열리는 팝업, 새로운 Home Assistant 패널"
card: "목록과 팝업이 페이지를 다시 그리지 않고 움직입니다. CrowPanel 9\"용 Home Assistant 패널은 도자기 같은 새 디자인으로 바뀌었습니다."
slug: "deki-0-71-home-assistant-panel"
date: 2026-12-27T00:30:00+01:00
draft: false
author: "Jai"
summary: "ESP32-P4의 큰 화면에서 페이지를 다시 그리지 않고 목록이 스크롤되고 팝업이 열립니다. Wi-Fi 연결도 더 안정적이고, Elecrow CrowPanel 9\"용 공개 Home Assistant 패널의 디자인을 새로 했습니다."
cover: "/img/news/home-panel-0-71.png"
coverAlt: "Elecrow CrowPanel Advanced 9\"의 Home Assistant 패널. 도자기 같은 타일에 카메라, 시계, 음악, 장보기 목록, 장면, 조명, 난방이 있다."
---

Deki 0.71은 큰 터치 화면을 위한 릴리스입니다. 목록, 팝업, 그리고 내용이 많은 페이지를 개선했습니다. Elecrow CrowPanel Advanced 9"(ESP32-P4)용 Home Assistant 패널도 함께 새로 디자인했습니다.

## 새로운 Home Assistant 패널

{{< youtube-short id="7cxdGIcXl3I" title="Elecrow CrowPanel Advanced 9\"에서 돌아가는 Home Assistant 패널" >}}

**[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard)** 는 여러분의 [Home Assistant](https://www.home-assistant.io)를 위한 오픈 소스 벽걸이 패널입니다.

- **도자기 같은 모습.** 타일 색 하나와 버튼 색 하나를 고르세요. 밝게도 어둡게도 됩니다.
- **30가지가 넘는 기기:** 조명, 블라인드, 난방, 잠금장치, 카메라, 스피커, 청소기, 장보기 목록 등.
- **기준은 Home Assistant입니다.** 거기서 추가하거나 이름을 바꾸면 패널이 따라갑니다.
- **손가락으로 배치.** 타일을 길게 눌러 옮기고, 모서리를 당겨 크기를 바꿉니다.
- **연결이 끊겨도 헷갈리지 않게.** Home Assistant에 닿지 않는 동안에도 화면은 볼 수 있고, 조작은 다시 연결될 때까지 잠깁니다.

보드는 [Elecrow CrowPanel Advanced 9"](https://www.elecrow.com/crowpanel-advanced-9inch-esp32-p4-hmi-ai-display-1024x600-ips-touch-screen-wifi-6-support.html?idd=5)입니다. 에디터에서 플레이를 누르면 PC에서 먼저 써 볼 수 있습니다.

## 더 부드러운 화면

CrowPanel 같은 화면(ESP32-P4의 MIPI-DSI)에서:

- **스크롤되는 목록은 다시 그리지 않고 옮깁니다.** 0.70에서는 페이지 전체만 그랬지만, 이제 목록의 타일과 줄에도 적용됩니다.
- **팝업은 보이는 페이지 위에 그대로 열립니다.** 아래 페이지를 다시 그리지 않습니다.

모든 기기에서:

- **오브젝트가 많은 페이지가 더 빨리 열립니다.** 페이지가 참조하는 오브젝트를 찾는 데 홈 패널의 방 하나에서 185 ms가 걸렸습니다. 이제 정렬된 목록에서 찾습니다.

## ESP32에서

- **ESP32-P4의 Wi-Fi에 필요한 메모리를 남겨 둡니다.** 화면이 바쁘면 메모리를 다 써서 연결이 끊길 수 있었습니다.
- **SD 카드에 문제가 있어도 보드가 멈추지 않습니다.** Wi-Fi를 별도 칩으로 쓰는 ESP32-P4에서는 응답하지 않는 카드 때문에 계속 재시작할 수 있었습니다.
- **더 작은 프로그램.** 크기를 우선할 파일과 속도를 지킬 파일을 고를 수 있습니다. 이것과 로그를 줄인 덕분에 홈 패널은 3.6 MB에서 3.1 MB가 되었습니다.

## 업데이트하기 전에

- **에디터를 0.71.0으로 업데이트한 다음, 패키지를** **패키지 관리자 → 업데이트** 에서 모두 함께 업데이트하세요.
- **블록을 옮기는 렌더러를 직접 작성했다면:** 이제 `MovedBlock`(하나) 대신 `MovedBlocks`(목록)로 답합니다.
- **이번 릴리스를 실제로 돌려 본 보드는 CrowPanel 9"뿐입니다.** 여러분의 보드에서 이상한 점이 보이면 [알려 주세요](https://github.com/dekiengine/deki-editor/issues).

[변경 내역](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [에디터 다운로드](/ko/editor/#download)
