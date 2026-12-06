---
title: "deki-input"
card: "터치, 키, 스틱을 필요한 곳으로."
slug: "input"
category: "gameplay"
summary: "입력 디스패치와 충돌 감지. 포인터 / 터치 / 키 이벤트를 관심 있는 컴포넌트에 전달하고, 아날로그 스틱이 가리키는 방향을 읽습니다."
repo: "https://github.com/dekiengine/deki-input"
depends:
  - deki-rendering
cover: "/img/packages/input.png"
---
`deki-input`은 플랫폼이 알려 주는 입력(마우스, 터치, 키)을 받아 그것을 요청한 컴포넌트에 넘겨줍니다. 누른 위치가 오브젝트에 닿았는지도 알려 주며, 버튼 같은 위젯은 이것으로 자신이 눌렸는지 압니다.

소형 장치 자체의 조작 장치도 다룹니다. 트랙볼은 ThinkPad TrackPoint처럼 동작하는 포인터가 될 수 있습니다. 천천히 굴리면 정밀하게 움직이고, 빠르게 돌리면 화면을 가로지르며(`acceleration`), 커서는 단계적으로 튀지 않고 미끄러지듯 멈춥니다(`glideMs`). 트랙볼 클릭은 마우스 클릭이므로, 터치용으로 만든 씬이 그대로 동작합니다. I2C 키보드는 데스크톱 키보드처럼 키를 보내며, 키보드에 백라이트가 있으면(`hasBacklight`) 게임 코드에서 `SetBacklight()`로 설정합니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-input 레퍼런스](https://dekiengine.github.io/deki-input/ko/)에 있습니다.
