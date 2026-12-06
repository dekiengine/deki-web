---
title: "deki-grass"
card: "카메라 주변에 깔리고 바람에 휘는 메시 풀."
slug: "grass"
category: "gameplay"
summary: "카메라 주변의 Terrain 위에 깔리는 꽉 찬 메시 풀입니다. 바람에 휘고, 휴대기의 GPU에서도 가볍습니다."
repo: "https://github.com/dekiengine/deki-grass"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
cover: "/img/packages/grass.png"
---
풀잎 하나하나가 잘라 낸 그림이 아니라 꽉 찬 형태입니다. 휴대기의 GPU처럼 꽉 찬 표면에 가려진 부분을 건너뛰는 GPU는, 초원을 같은 크기의 다른 메시만큼 싸게 그립니다.

Terrain 아래에 **Mesh**와 **Grass**가 있는 자식을 추가하세요. 풀이 자랄 땅의 **Layer**를 고르거나, Terrain에 **Mask**를 칠해 칠한 곳에만 자라게 합니다. 나머지는 Radius, Spacing, Blades, Height, Width, Wind로 정합니다.

CPU는 풀 무더기를 카메라 주변에 고리 모양으로 한 번만 배치합니다. 가까이는 촘촘하고 가늘게, 멀리는 드물고 넓게 배치합니다. 매 프레임 보이는 무더기만 GPU로 가며, 꼭짓점 하나에 12바이트입니다. 풀잎은 저마다 그 아래 땅의 색을 띠고 Sky의 바람에 휩니다. 가장자리 가까이의 풀잎은 땅속으로 줄어들므로, 갑자기 나타나거나 사라지는 풀잎이 없습니다. 눈은 풀을 덮고, 안개와 Stylized 룩도 풀에 적용됩니다.

Anbernic RG40XX H에서 35 m의 풀은 프레임당 CPU 시간 약 1.8 ms가 듭니다. GPU로만 그립니다.

실험적인 패키지로, 0.50에서 새로 나왔습니다. 추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-grass 레퍼런스](https://dekiengine.github.io/deki-grass/ko/)에 있습니다.
