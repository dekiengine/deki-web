---
title: "deki-miyoo-boards"
card: "Miyoo Mini에 게임을 빌드하고 설치."
slug: "miyoo-boards"
category: "platform"
chip: "ARM Cortex-A7"
summary: "Miyoo Mini를 빌드 대상으로 제공합니다. 빌드 패널에서 고르면 Build로 Miyoo 메뉴용 앱을 만들고, Install로 휴대기의 SD 카드에 넣습니다. 앱은 순정 펌웨어든 Onion OS든 Apps에 나타납니다."
repo: "https://github.com/dekiengine/deki-miyoo-boards"
depends:
  - deki-input
cover: "/img/packages/miyoo-boards.png"
faq:
  - q: "Miyoo Mini용 게임을 만들 수 있나요?"
    a: "네. Deki 에디터가 Miyoo Mini용으로 게임을 빌드해 SD 카드에 설치하고, 순정 펌웨어와 Onion OS 모두에서 Apps에 나타납니다. 게임은 Arm 크로스 컴파일러로 빌드하는 Linux 프로그램이며, 컴파일러는 에디터가 직접 내려받습니다. 패키지는 Deki 0.30부터 패키지 매니저에 있습니다."
  - q: "Miyoo Mini에서 3D 게임이 돌아가나요?"
    a: "네. deki-3d의 소프트웨어 래스터라이저가 Miyoo Mini의 두 코어에 일을 나눕니다. 조명을 받는 텍스처 입힌 삼각형 6,000개짜리 장면이 초당 60프레임, 13,000개짜리가 30프레임을 유지합니다."
  - q: "아직 안 되는 것은 무엇인가요?"
    a: "소리, 배터리, 밝기입니다. 테스트는 Onion OS에서 했고, 순정 펌웨어도 같은 방식으로 돌아갈 것으로 봅니다. 툴체인은 아직 Windows용으로만 고정되어 있습니다."
---
휴대용 게임기도 패키지입니다. Miyoo Mini는 듀얼 코어 ARM Cortex-A7과 640x480 화면으로 Linux를 실행하며, 게임은 Arm의 크로스 컴파일러로 빌드한 Linux 프로그램입니다. 컴파일러는 에디터가 직접 내려받아 검증합니다.

| 대상 | 휴대기 | 화면 | 입력 |
| --- | --- | --- | --- |
| `miyoo_mini` | Miyoo Mini, 순정 펌웨어 또는 Onion OS | 320x240, 32비트 색상, 640x480 패널에 2배로 표시 | 버튼과 방향 패드를 키로, `deki-input`을 통해 |

게임은 패널 고유의 32비트 색상으로 320x240에 그립니다. 전용 스레드가 각 프레임을 CPU의 NEON 벡터 유닛으로 패널의 프레임버퍼에 확대하고, 게임이 시작할 때 잰 패널의 주사율에 맞춰 전환합니다. 프레임은 온전하고 고르게 표시됩니다. 30 FPS 게임은 고른 30프레임을 보여 주고, 다른 프레임보다 오래 표시된 프레임은 히치로 로그에 남습니다. 프레임 레이트 카운터는 게임 루프가 도는 횟수가 아니라 패널에 표시된 프레임을 셉니다.

`deki-3d`의 소프트웨어 래스터라이저는 두 코어에 일을 나눕니다. Miyoo Mini에서 측정한 결과, 조명과 텍스처가 있는 6,000개 삼각형의 섬은 패널의 60 FPS를 유지하고, 13,000개 삼각형의 섬은 30 FPS를 유지합니다.

**Install**은 카드 리더에 꽂은 카드로 앱을 복사합니다. 이동식 드라이브에 있는 Miyoo 카드가 모두 순정 펌웨어인지 Onion인지와 함께 목록에 나오고(Onion에서 확인했으며, 순정에서도 같은 방식으로 동작할 것으로 예상합니다), 각 파일을 다시 읽어 확인한 뒤에 이전 앱을 바꾸므로, 도중에 카드를 빼도 이전 앱은 남습니다.

Deki 0.30부터 패키지 관리자에서 받을 수 있습니다. 툴체인은 아직 Windows용만 있고, 사운드, 배터리, 밝기는 아직 지원하지 않습니다. 자세한 내용은 [README](https://github.com/dekiengine/deki-miyoo-boards#readme)에 있습니다.
