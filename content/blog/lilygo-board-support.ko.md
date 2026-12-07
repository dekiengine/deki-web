---
title: "T-Deck Plus와 T-Display S3, 꺼내서 바로"
card: "보드를 고르고, Build를 누르고, 플레이."
slug: "lilygo-board-support"
date: 2026-09-11
brands: ["lilygo"]
author: "Jai"
summary: "LilyGO 보드 두 종의 보드 지원이 들어갑니다. 프로젝트를 열고, 보드를 고르고, 빌드하면 됩니다. 직접 초기 구동 작업을 할 필요가 없습니다."
cover: "/img/news/lilygo-boards.png"
coverAlt: "나란히 놓인 LilyGO T-Deck Plus와 T-Display S3 AMOLED."
---

Deki의 다음 보드 지원은 LilyGO 보드 두 종을 직접 겨냥합니다. **T-Display S3**(ESP32-S3)와 **T-Deck Plus**입니다.

꺼내서 바로 쓴다는 말은 문자 그대로입니다. 지금은 엔진을 새 보드에 올리려면 디스플레이 드라이버를 직접 올바른 핀에 연결하고, 어떤 통합 패키지가 필요한지 알아내고, 패널 포맷을 맞춰야 겨우 첫 프레임을 볼 수 있습니다. 이 두 보드는 그 작업을 패키지 안에서 한 번 해 두고 배포하므로, 과정은 이렇습니다. 프로젝트를 열고, 보드를 고르고, 빌드하고, 실행합니다.

그 위의 모든 것은 이미 보드와 무관합니다. 씬, 컴포넌트, 익스포트한 필드는 자신이 무엇 위에서 돌아가는지 모릅니다. 그리고 엔진이 정의하는 프로바이더 인터페이스 덕분에 주변 장치도 다른 컴포넌트와 다를 바 없는 컴포넌트입니다. 보드 지원은 여전히 직접 작성해야 했던 마지막 조각이었습니다.

[LilyGO](https://lilygo.cc/)가 이 작업을 지원해 주고 있어서 이 두 보드가 먼저입니다. 감사드립니다.

둘 다 아직 완성되지 않았고, 이 글은 릴리스 노트가 아닙니다. 완성되면 다른 모든 것과 마찬가지로 [카탈로그](/ko/packages/)에 패키지로 올라가며, 저장소는 [github.com/orgs/dekiengine](https://github.com/orgs/dekiengine/repositories)에 있습니다.
