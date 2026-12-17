---
title: "deki-qr"
card: "카메라로 QR 코드를 읽고, 직접 만들 수도 있습니다."
slug: "qr"
category: "data"
summary: "QR 코드: 카메라 등의 화면에서 읽고, 텍스트로 만듭니다. 모든 플랫폼에서 실행됩니다."
repo: "https://github.com/dekiengine/deki-qr"
status: "0.70에서 제공 예정"
cover: "/img/packages/qr.png"
---
`deki-qr`는 화면에서 QR 코드를 읽고, 텍스트로 QR 코드를 만듭니다. 모든 것이 이 패키지 안에 있고 외부 라이브러리나 드라이버가 없어 모든 플랫폼에서 실행됩니다.

`Read()`는 [deki-camera](/ko/packages/camera/) 등에서 얻은 흑백 화면을 받아, 코드가 돌아가 있거나 기울어졌거나 좌우가 뒤집혀 있어도 찾아냅니다. `Make()`는 텍스트를 담을 수 있는 가장 작은 코드를 돌려주며, 게임이 원하는 대로 그립니다. 위 그림의 코드도 이것으로 만들었습니다. 스캔하면 이 사이트가 열립니다.

`ParseWifi()`는 휴대폰이 Wi-Fi를 공유할 때 보여 주는 코드를 이해하므로, 카메라가 있는 장치는 비밀번호를 입력하지 않고도 네트워크에 연결할 수 있습니다.

버전 1부터 40까지와 네 가지 오류 정정 수준을 모두 지원하며, 숫자, 대문자, 바이트를 다룹니다. 한자 모드와 Micro QR은 지원하지 않습니다.

패키지 매니저에는 Deki 0.70과 함께 추가됩니다. 소스와 README는 이미 [GitHub](https://github.com/dekiengine/deki-qr)에 있습니다.

QR Code는 DENSO WAVE INCORPORATED의 등록 상표입니다.
