---
title: "deki-sdcard"
card: "게임 실행 중에 SD 카드에서 에셋을 불러옵니다."
slug: "sdcard"
category: "bus"
summary: "SD 카드 지원. 카드를 마운트해 에셋 매니저가 런타임에 카드에서 스트리밍할 수 있게 합니다."
repo: "https://github.com/dekiengine/deki-sdcard"
cover: "/img/packages/sdcard.png"
---
부트 장면에 `SDCardComponent`를 놓고 카드의 핀(SDMMC 또는 SPI)을 설정하면 부팅할 때 카드가 마운트되어, 게임이 실행되는 동안 에셋을 거기서 스트리밍할 수 있습니다. 데스크톱에서는 같은 읽기가 일반 파일 시스템으로 갑니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-sdcard 레퍼런스](https://dekiengine.github.io/deki-sdcard/ko/)에 있습니다.
