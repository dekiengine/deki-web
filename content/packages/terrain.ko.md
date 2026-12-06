---
title: "deki-terrain"
card: "에디터에서 만드는 지형: 높이, 구멍, 칠한 레이어."
slug: "terrain"
category: "gameplay"
summary: "에디터에서 만드는 지형입니다. 높이는 생성기나 하이트맵에서 오고, 구멍을 뚫어 동굴로 이을 수 있으며, 레이어를 최대 여덟 개까지 칠합니다. 에디터가 베이크하므로 게임은 불러오기만 합니다."
repo: "https://github.com/dekiengine/deki-terrain"
status: "experimental"
depends:
  - deki-rendering
  - deki-2d
  - deki-3d
cover: "/img/packages/terrain.png"
---
오브젝트에 **Mesh**와 **Terrain**을 추가하고 **New terrain**을 누르세요. 생성된 지형과, 규칙에 따라 깔린 레이어가 담긴 `.terrain` 파일이 만들어집니다. 그리는 것은 Mesh이므로, 다른 메시와 마찬가지로 셰이딩, 그림자, 셰이더가 그대로 적용됩니다.

높이는 생성기(물에 깎인 산과 골짜기)나 회색조 하이트맵에서 옵니다. 16비트 PNG는 65,536단계를 그대로 유지하므로 경사가 매끄럽습니다. **Wear Peaks**는 바늘 같은 봉우리와 칼날 같은 능선을 깎아 냅니다. 실제 산에는 그런 것이 없기 때문입니다.

브러시는 씬 뷰에서 씁니다. **Raise**, **Smooth**, **Flatten**, **Paint**, **Holes**, **Mask**가 있고, 한 번 그은 획이 실행 취소 한 단계입니다. 지형 위에는 레이어를 최대 여덟 개까지 칠할 수 있고, 레이어마다 사진이 하나씩 있습니다. **Paint By Rules**는 땅의 생김새에 따라 레이어를 깝니다. 가파른 곳에는 바위, 어느 높이 위로는 눈, 물가에는 모래를 깝니다.

에디터가 지형을 LOD 단계별로 베이크해 두므로, 씬이 시작될 때 만드는 것은 없습니다. GPU로 그리거나, deki-3d의 소프트웨어 래스터라이저로 그립니다.

Terrain은 땅과 물만 그리고, 그 위에 있는 것은 그리지 않습니다. 풀, 바위, 나무, 플레이어는 다른 컴포넌트의 몫이며, 그 컴포넌트들이 어떤 지점에 무엇이 있는지 Terrain에 묻습니다. `HeightAt`, `NormalAt`, `ColourAt`, 그 지점의 레이어, 또는 "여기에 풀이 자란다" 같은 칠한 마스크입니다. `deki-grass`와 `deki-placement`가 이렇게 동작합니다.

에이전트는 명령줄에서 `terrain_create`, `terrain_mask`, `terrain_at`으로 지형을 만들고 칠할 수 있습니다.

실험적인 패키지로, 0.50에서 새로 나왔습니다. 파일 형식은 바뀔 수 있습니다. 추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-terrain 레퍼런스](https://dekiengine.github.io/deki-terrain/ko/)에 있습니다.
