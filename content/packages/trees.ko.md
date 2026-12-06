---
title: "deki-trees"
card: "모델 파일 없이 숫자 몇 개로 키우는 나무."
slug: "trees"
category: "gameplay"
summary: "씬을 불러올 때 숫자 몇 개로 키우는 나무로, 모델 파일이 필요 없습니다. 참나무, 사시나무, 투펠로, 전나무, 또는 직접 만든 나무."
repo: "https://github.com/dekiengine/deki-trees"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/trees.png"
---
오브젝트에 **Mesh**와 **Tree**를 추가하고 **Preset**을 고르세요. Oak, Aspen, Tupelo, Fir가 있습니다. **Seed**는 같은 종류의 다른 나무를 만들고, **Custom**은 그 뒤에 있는 숫자를 모두 보여 줍니다. 나무는 씬을 불러올 때, 그리고 숫자가 바뀔 때마다 다시 자라므로, 함께 배포할 모델 파일이 없습니다.

줄기와 가지는 Weber and Penn의 모델(SIGGRAPH 1995)대로 자랍니다. Arbaro와 Blender's Sapling의 바탕이 된 모델이므로, 그 도구들에서 만든 나무를 숫자로 옮겨 넣을 수 있습니다.

잎은 게임이 부드러운 잎을 만드는 방식으로 만듭니다. 활엽수의 수관은 몇 개의 꽉 찬 덩어리이고, 그 표면에 잎 카드가 붙어 있습니다. 그래서 윤곽은 잎처럼 보이면서도 안쪽에는 잘라 내는 픽셀의 비용이 들지 않습니다. 전나무는 꽉 찬 몸체 위를 잎가지가 덮습니다. 수관 전체가 하나의 둥근 물체처럼 빛을 받습니다.

나무는 화면에서 작을수록 덜 그리며, 따로 설정할 것은 없습니다. 잎은 더 적고 큰 잎으로 바뀌고, 잔가지는 빠집니다. 가까이에서 나무 하나는 삼각형 약 2,700~3,300개입니다. **Detail**은 작은 보드에서 잎 카드를 더 적게 남깁니다. 그보다 더 멀어지면 `deki-impostors`가 나무를 카드 한 장으로 그립니다.

GPU로 그리거나, deki-3d의 소프트웨어 래스터라이저로 그립니다. 실험적인 패키지로, 0.50에서 새로 나왔습니다. 추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-trees 레퍼런스](https://dekiengine.github.io/deki-trees/ko/)에 있습니다.
