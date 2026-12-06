---
title: "deki-anbernic-boards"
card: "Anbernic RG40XX H에 게임을 빌드하고 설치."
slug: "anbernic-boards"
category: "platform"
chip: "ARM Cortex-A53"
summary: "Anbernic RG40XX H를 빌드 대상으로 제공합니다. 빌드 패널에서 고르면 Build로 휴대기의 순정 펌웨어용 앱을 만들고, Install로 SD 카드에 넣거나 Wi-Fi로 보냅니다. 앱은 Apps 목록에 나타납니다."
repo: "https://github.com/dekiengine/deki-anbernic-boards"
depends:
  - deki-input
  - deki-rendering
cover: "/img/packages/anbernic-boards.png"
faq:
  - q: "Anbernic RG40XX H용 게임을 만들 수 있나요?"
    a: "네. Deki 에디터가 RG40XX H의 순정 펌웨어용으로 게임을 빌드해 SD 카드나 Wi-Fi로 설치하고, 게임은 Apps 목록에 나타납니다. 게임은 Arm 크로스 컴파일러로 빌드하는 Linux 프로그램이며, 컴파일러는 에디터가 직접 내려받습니다. 패키지는 Deki 0.40부터 패키지 매니저에 있습니다."
  - q: "얼마나 빠른가요?"
    a: "첫 게임 가이드의 농장은 4개 레이어의 아이소메트릭 맵을 640x480 화면에 두 배 크기로 그리며, 패널의 초당 60프레임으로 돌아갑니다."
  - q: "아직 안 되는 것은 무엇인가요?"
    a: "배터리, 밝기, 진동, HDMI 출력입니다. 소리는 Deki 0.50부터 됩니다. 툴체인은 아직 Windows용으로만 고정되어 있습니다."
---
휴대용 게임기도 패키지입니다. Anbernic RG40XX H는 Allwinner H700(ARM Cortex-A53 코어 4개)에서 Linux를 실행하며, 640x480 화면과 버튼, 스틱 두 개가 있습니다. 게임은 Arm의 크로스 컴파일러로 빌드한 Linux 프로그램입니다. 컴파일러는 에디터가 직접 내려받아 검증합니다. RG40XX H는 Anbernic이 제공해 주었습니다.

| 대상 | 휴대기 | 화면 | 입력 |
| --- | --- | --- | --- |
| `anbernic_rg40xx_h` | Anbernic RG40XX H, 순정 펌웨어 | 640x480, 32비트 색상, 패널 고유의 크기 | 버튼, 방향 패드, 왼쪽 스틱을 키로, 두 스틱을 스틱으로, `deki-input`을 통해 |

게임은 패널 고유의 640x480으로 그리고, 전용 스레드에 넘깁니다. 이 스레드는 복사 없이 패널의 주사율에 맞춰 각 프레임을 표시합니다. 두 배 크기로 그린 픽셀 아트는 카메라의 Pixel Perfect를 켜면 화면 픽셀 하나씩 움직입니다.

**Install**은 카드 리더에 꽂은 카드로 앱을 복사하거나, 카드를 꽂아 둔 채로 휴대기에 Wi-Fi로 보냅니다. 플랫폼에 휴대기 주소를 넣으면 에디터가 여러분의 SSH 키로 로그인합니다. 어느 쪽이든 각 파일을 확인한 뒤에 이전 앱을 바꾸고, 앱을 시작하는 스크립트는 마지막에 넣으며, 에디터가 설치하지 않은 앱은 건드리지 않습니다.

0.50부터는 GPU가 게임을 그립니다. 휴대기의 Mali-G31이 OpenGL ES 3로 매 프레임을 만들고 스프라이트, 텍스트, 3D 메시, 조명, 화면 효과를 모두 그리며, GPU가 켜지지 않으면 CPU가 대신 그립니다. `deki-audio`의 소리는 스피커와 헤드폰으로 나오고, 런처의 볼륨으로 시작해 볼륨 버튼을 따릅니다.

Deki 0.40부터 패키지 관리자에서 받을 수 있습니다. 툴체인은 아직 Windows용만 있고, 배터리와 밝기는 다음 차례입니다. 자세한 내용은 [README](https://github.com/dekiengine/deki-anbernic-boards#readme)에 있습니다.
