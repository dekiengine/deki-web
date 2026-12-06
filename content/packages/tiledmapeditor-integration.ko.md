---
title: "deki-tiledmapeditor-integration"
card: "Tiled로 맵을 그리고 프로젝트에 넣기만 하세요."
slug: "tiledmapeditor-integration"
category: "assets"
summary: "Tiled Map Editor 통합. 프로젝트에 .tmj 파일을 넣으면 에디터가 스트리밍 가능한 바이너리 타일맵으로 베이크합니다."
repo: "https://github.com/dekiengine/deki-tiledmapeditor-integration"
depends:
  - deki-2d
  - deki-rendering
cover: "/img/packages/tiledmapeditor-integration.png"
---
맵은 [Tiled](https://www.mapeditor.org)에서 그립니다. 내보낸 `.tmj` 맵과 `.tsj` 타일셋을 프로젝트의 `assets/` 폴더에 넣으면 에디터가 바이너리 형식으로 구워 냅니다. ESP32에서는 SD 카드에서 스트리밍하고 데스크톱에서는 바로 읽을 수 있는 형식입니다.

0.40부터 맵이 Tiled에서 그린 그대로 들어옵니다. 직교, 아이소메트릭, 육각형, 엇갈린 맵, 맵에 놓은 타일 오브젝트, 애니메이션 타일, 이미지 레이어와 그룹 레이어, 레이어 불투명도·틴트·패럴랙스, 그리고 블렌드 모드. 카메라와 함께 스크롤되는 맵은 자기 픽셀의 사본을 가지고 있어서, 보드에서도 카메라를 움직이는 비용이 적습니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-tiledmapeditor-integration 레퍼런스](https://dekiengine.github.io/deki-tiledmapeditor-integration/ko/)에 있습니다.
