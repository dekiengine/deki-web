---
title: "deki-impostors"
card: "먼 오브젝트를 빛을 받는 카드 한 장으로."
slug: "impostors"
category: "gameplay"
summary: "먼 오브젝트를 메시에서 베이크한, 빛을 받는 카드 한 장으로 그립니다. Impostor Baker 창이 함께 있습니다."
repo: "https://github.com/dekiengine/deki-impostors"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/impostors.png"
---
Mesh 옆에 둔 **Impostor**는 메시가 화면에서 작은 동안 메시를 그 자신의 그림으로 그립니다. 메시는 삼각형 수백, 수천 개이지만 카드는 한 장입니다.

에디터는 Mesh가 그리는 것이면 모델이든 코드로 키운 나무든 무엇이든, 사방과 위에서 본 그림으로 베이크합니다. 메시가 바뀌면 스스로 다시 베이크합니다. **Tools > 3D > Impostor Baker**는 씬에 오브젝트 없이 모델을 베이크하고, 먼 오브젝트가 어느 쪽에서 어떻게 보이는지 보여 줍니다.

그림마다 표면이 향하는 방향을 담고 있어서, GPU가 메시와 같은 방식으로 카드에 빛을 비추고, 카드는 그림자도 드리웁니다. Anbernic RG40XX H에서 카드로 그린 초원은 온전한 나무로 그렸을 때와 밝기 차이가 1~2% 이내입니다. 카드는 버텍스 셰이더에서 시선 쪽으로 돌므로 드로우 배치는 매 프레임 CPU 비용이 없고, 밉맵이 먼 카드의 깜빡임을 막습니다.

`deki-placement`는 먼 나무와 바위에 이것을 씁니다. 실험적인 패키지로, 0.50에서 새로 나왔습니다. 추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-impostors 레퍼런스](https://dekiengine.github.io/deki-impostors/ko/)에 있습니다.
