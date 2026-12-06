---
title: "deki-placement"
card: "바위, 나무, 소품을 브러시로 땅 위에 배치."
slug: "placement"
category: "gameplay"
summary: "브러시로 Terrain 위에 배치하는 모델입니다. LOD와 함께 묶어서 그리고, 먼 모델은 임포스터로 그리며, 밑동은 땅에 섞어 넣습니다."
repo: "https://github.com/dekiengine/deki-placement"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
  - deki-impostors
cover: "/img/packages/placement.png"
---
Terrain을 선택하고 브러시에서 **Place**를 고르세요. **New Placement**는 `.placement` 파일을 만들고, **Add Model**은 오브젝트 종류를 하나 추가합니다. 프로젝트에 있는 모델이면 무엇이든 됩니다. 땅 위를 끌면 브러시가 고리 안에 그 종류를 깔며, 어느 것도 다른 것과 Spacing보다 가깝게 놓이지 않습니다. Shift를 누르면 지웁니다. 한 번 그은 획이 실행 취소 한 단계입니다.

종류마다 크기 범위, 무작위 회전, 경사를 따라 얼마나 기우는지(나무는 똑바로 서고, 바위는 경사면에 눕습니다), 땅에 얼마나 묻히는지를 정합니다.

오브젝트는 땅의 정사각형 구역별로 묶어서 LOD와 함께 그리고, 먼 것은 `deki-impostors`를 통해 하나당 카드 한 장으로 그립니다. 그래서 물건을 채운 언덕도 휴대기에서 가볍습니다.

**Blend**는 모델이 땅과 만나는 딱딱한 경계선을 없앱니다. 모델의 밑동을 그 모델이 서 있는 땅으로 그리고 위로 갈수록 흐려지게 하며, 맞닿는 틈에는 부드러운 그늘을 넣습니다. 바위는 놓인 자리의 풀밭이나 모래 속에 앉습니다. **Ground Blend** 컴포넌트는 오두막이나 우물처럼 손으로 놓은 모델에 같은 일을 합니다.

실험적인 패키지로, 0.50에서 새로 나왔습니다. 파일 형식은 바뀔 수 있습니다. 추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-placement 레퍼런스](https://dekiengine.github.io/deki-placement/ko/)에 있습니다.
