---
title: "deki-lovyangfx-integration"
card: "LovyanGFX로 화면과 터치를."
slug: "lovyangfx-integration"
category: "platform"
summary: "LovyanGFX 1.2.29를 통한 임베디드 디스플레이와 터치. 일반적인 SPI/병렬 TFT와 FT6336U 정전식 터치 패널을 구동합니다."
repo: "https://github.com/dekiengine/deki-lovyangfx-integration"
depends:
  - deki-i2c
  - LovyanGFX 1.2.29 (external, FreeBSD)
cover: "/img/packages/lovyangfx-integration.png"
deprecated: true
replacedBy: "deki-display"
---
**지원 중단: [deki-display](/ko/packages/display/)를 사용하세요.** 이 패키지는 0.50 이후 릴리스되지 않습니다. 흔한 화면과 터치 컨트롤러는 deki-display가 직접 구동하며, 티어링이 없고 외부 라이브러리도 필요 없습니다. 아직 지원하지 않는 화면은 deki-display에 추가합니다. 옮기는 방법은 이 패키지의 README에 있습니다.

LovyanGFX(1.2.29, FreeBSD 라이선스)를 통해 임베디드 보드의 디스플레이와 터치를 다룹니다. LovyanGFX는 ESP32 보드에서 흔히 쓰는 소형 SPI와 8비트 병렬 화면 대부분을 지원합니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-lovyangfx-integration 레퍼런스](https://dekiengine.github.io/deki-lovyangfx-integration/ko/)에 있습니다.
