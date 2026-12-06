---
title: "deki-nodegraph"
card: "비주얼 도구의 바탕이 되는 노드 캔버스."
slug: "nodegraph"
category: "gameplay"
summary: "노드 그래프 캔버스: 에디터 창, 실행 취소, 도메인, 노드 등록을 제공하며, 노드가 무엇을 의미하는지는 정하지 않습니다."
repo: "https://github.com/dekiengine/deki-nodegraph"
cover: "/img/packages/nodegraph.png"
---
`deki-nodegraph`는 그래프 언어가 아니라 컨테이너이자 캔버스입니다. 런타임에는 컴파일된 그래프 에셋을 로드하고, 그래프를 만드는 에디터 창을 호스팅합니다. 이 패키지의 어떤 부분도 노드가 하는 일을 알지 못합니다. 이를 사용하는 패키지가 자신의 노드 타입과 그래프 도메인을 선언하고, 이 패키지는 그것을 그리고 실행합니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-nodegraph 레퍼런스](https://dekiengine.github.io/deki-nodegraph/ko/)에 있습니다.
