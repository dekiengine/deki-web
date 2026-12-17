---
title: "deki-camera"
card: "카메라의 최신 화면을 바로 게임으로."
slug: "camera"
category: "peripheral"
summary: "카메라 인터페이스: 켜기, 끄기, 그리고 최신 화면. 드라이버는 보드의 플랫폼 패키지가 제공합니다."
repo: "https://github.com/dekiengine/deki-camera"
status: "0.70에서 제공 예정"
chip: "SC2336"
bus: "MIPI-CSI"
cover: "/img/packages/camera.png"
---
`deki-camera`는 카메라가 찍은 최신 화면을 게임에 건네줍니다. `Camera::GetCurrent()`는 보드의 카메라를 돌려주고, 카메라가 없는 장치에서는 아무것도 돌려주지 않으므로 게임은 카메라가 필요한 부분을 숨길 수 있습니다. `Start()`로 켜고, `Take()`로 최신 화면을 받고, `Stop()`으로 끄면서 메모리를 돌려줍니다.

화면은 대부분의 디스플레이가 쓰는 RGB565 형식입니다. `ToGrey()`는 화면의 밝기를 주며, [deki-qr](/ko/packages/qr/)가 여기서 코드를 읽습니다.

카메라는 `Start()`와 `Stop()` 사이에만 촬영합니다. 이 패키지는 화면을 저장하지 않고 어디로도 보내지 않습니다.

드라이버는 보드의 플랫폼 패키지에 들어 있습니다. 첫 드라이버는 `deki-esp32-integration`의 ESP32-P4용으로, SC2336 센서를 1024x600, 초당 30장으로 사용합니다. Elecrow의 카메라 모듈을 단 [CrowPanel Advanced 9"](/ko/packages/elecrow-boards/)가 그 예입니다.

패키지 매니저에는 Deki 0.70과 함께 추가됩니다. 소스와 README는 이미 [GitHub](https://github.com/dekiengine/deki-camera)에 있습니다.
