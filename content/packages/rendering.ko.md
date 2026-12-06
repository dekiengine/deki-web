---
title: "deki-rendering"
card: "모든 Deki 게임이 쓰는 카메라와 렌더러."
slug: "rendering"
category: "gameplay"
summary: "핵심 렌더링 파이프라인: 카메라, 렌더 시스템, 표준 2D 렌더러, QuadBlit, 렌더 패스, 정렬."
repo: "https://github.com/dekiengine/deki-rendering"
depends:
  - deki-editor (DLL)
cover: "/img/packages/rendering.png"
---
모든 그래픽 패키지가 이 패키지 위에 있습니다. 카메라, 매 프레임을 그리는 렌더 시스템, 표준 2D 렌더러, 모든 스프라이트와 글리프가 거치는 하나의 블릿 루틴(`QuadBlit`), 그리고 다른 렌더러가 함께 쓰는 정렬과 클리핑이 들어 있습니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-rendering 레퍼런스](https://dekiengine.github.io/deki-rendering/ko/)에 있습니다.
