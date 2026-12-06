---
title: "Deki Engine"
card: "작은 기기와 데스크톱을 위한 하나의 엔진과 에디터."
category: "Engine"
summary: "엔진 하나와 그 에디터. 작은 디바이스와 데스크톱에서 게임, 앱, 그 밖의 무엇이든 만듭니다. 무료 오픈 소스입니다."
lede: "작은 디바이스용 게임, 앱, 그 밖의 무엇이든 만드세요. 에디터에서 씬을 배치하고, C++로 컴포넌트를 작성하고, 실행을 누른 뒤 디바이스로 보내면 됩니다."
download_label: "{os}용 다운로드"
meta: "버전 {version} · 무료 오픈 소스 (Apache 2.0)"
all_downloads: "모든 다운로드"
getting_started: "시작하기"
first_game: "첫 게임 만들기"
first_app: "첫 앱 만들기"
source: "소스 코드"
ai: "AI 에이전트"
windows_note: "원하는 곳에 풀고 `DekiEditor`를 실행합니다. 컴파일러가 들어 있어 따로 설치할 것이 없습니다. Windows에서 SmartScreen 경고가 나오면 **추가 정보**, **실행** 순서로 누르세요. 아직 코드 서명이 되어 있지 않습니다."
shot_alt: "데모 프로젝트를 연 Deki 에디터"
cta_title: "만들기 시작"
aliases: ["editor"]
makes_title: "게임, 앱, 그 밖의 무엇이든"
makes:
  - title: "게임"
    text: "스프라이트, Tiled 맵, 물리, 파티클, 상태 머신, 3D. 이 농장은 T-Deck에서 초당 60프레임으로 실행됩니다."
    image: "/img/news/farm-tdeck.png"
    alt: "엔진이 그린 농장 게임"
  - title: "앱과 인터페이스"
    text: "버튼, 목록, 슬라이더, 원하는 폰트의 텍스트. 그 뒤에는 Wi-Fi, BLE, GPS, LoRa가 있습니다. 대시보드도, 배지도, 도구도 됩니다."
    image: "/img/news/widgets-tdeck.png"
    alt: "버튼, 피커, 텍스트가 있는 화면"
  - title: "그 밖의 무엇이든"
    text: "렌더러까지 포함해 모든 부분이 패키지입니다. 렌더러를 빼면 Deki는 화면 없는 서비스를 위한 작은 코어가 됩니다."
    image: "/img/engine/core-and-packages.png"
    alt: "패키지에 둘러싸인 엔진 코어"
examples_title: "Deki로 만든 것"
examples:
  - title: "Tiny Farm"
    text: "첫 가이드에서 만드는 게임. 순무를 심고, 흔들리는 탑으로 쌓아 나르고, 헛간에서 팝니다."
    image: "/img/news/farm-web.png"
    alt: "헛간 옆 농장에 있는 소녀"
    url: "/play/farm/"
    link: "플레이"
  - title: "타이머"
    text: "두 번째 가이드에서 만드는 앱. 다이얼, 슬라이더, 버튼이 있는 카운트다운입니다."
    image: "/img/news/first-app.png"
    alt: "다이얼, 슬라이더, 정지 버튼이 있는 카운트다운 타이머"
    url: "docs:guide-first-app.html"
    link: "가이드 읽기"
  - title: "위젯"
    text: "버튼, 피커, 대화 상자, 글자 입력, 차트. 모두 씬에 놓는 컴포넌트입니다."
    image: "/img/news/widgets-pickers.png"
    alt: "스테퍼, 드롭다운, 날짜 피커가 있는 화면"
    url: "blog/deki-0-22-widgets/"
    link: "글 읽기"
  - title: "물리"
    text: "상자는 쌓이고, 밧줄은 흔들리고, 문은 경첩으로 돕니다. 어느 기기에서나 똑같이 동작합니다."
    image: "/img/news/physics.webp"
    alt: "경사로에 떨어지는 도형, 밧줄, 쌓인 상자"
    url: "docs:guide-physics.html"
    link: "가이드 읽기"
features:
  - title: "보이는 그대로 디바이스에 그려집니다"
    text: "스프라이트, 텍스트, 파티클, 타일맵을 씬에 배치합니다. 플레이 모드는 디바이스와 같은 렌더러를 실제 화면 크기로 사용하므로 뜻밖의 차이가 없습니다."
    image: "/img/editor-sceneview.png"
    alt: "메뉴를 보여 주는 씬 뷰"
  - title: "코드에 인스펙터가 따라옵니다"
    text: "필드에 `DEKI_EXPORT`를 붙이면 슬라이더, 색상 선택기, 에셋 선택기 등 알맞은 컨트롤로 인스펙터에 나타납니다. 등록할 것은 없습니다."
    image: "/img/editor-inspector.png"
    alt: "컴포넌트 필드를 보여 주는 인스펙터"
  - title: "실행 중에 코드 변경"
    text: "코드를 저장하고 에디터로 돌아오면 씬이 실행되는 채로 다시 빌드하고 불러옵니다."
    image: "/img/news/live-tweak.png"
    alt: "에디터에서 실행 중인 게임"
  - title: "버튼 하나로 디바이스에"
    text: "디바이스를 고르고 **빌드 후 플래시** 를 누르면 빌드 패널이 앱이나 게임을 컴파일해 보냅니다."
    image: "/img/editor-build.png"
    alt: "디바이스를 선택한 빌드 패널"
  - title: "하나의 프로젝트, 모든 화면"
    text: "각 디바이스는 자신의 해상도로 그리고, 카메라가 월드를 얼마나 보여 줄지 정합니다."
    image: "/img/news/any-screen.png"
    alt: "네 가지 화면에서 실행되는 같은 게임"
  - title: "작은 칩에서도 빠릅니다"
    text: "모든 것을 소프트웨어로, 화면 자체의 색 포맷으로 그립니다. 화면 대부분이 그대로일 때는 바뀐 부분만 그려서 보냅니다."
    image: "/img/engine/frames.png"
    alt: "엔진이 320x240으로 렌더링한 프레임 세 장"
---

## 실행되는 곳

플랫폼도 패키지이므로, 프로젝트 하나를 이 모두에 맞춰 빌드할 수 있습니다.

| 플랫폼 | 설명 |
| --- | --- |
| ESP32 | 계열 전체를 ESP-IDF로 빌드합니다. 에디터가 펌웨어를 빌드하고 플래시합니다. 지금까지 실제 하드웨어에서 돌려 본 것은 ESP32-S3입니다. |
| Tactility | 프로젝트가 펌웨어가 아니라 Tactility OS 안의 앱으로 실행됩니다. 실험적입니다. |
| Miyoo Mini | Linux 휴대용 기기입니다. 에디터가 게임을 빌드해 SD 카드에 설치합니다. |
| Anbernic RG40XX H | Linux 휴대용 기기입니다. 에디터가 게임을 빌드해 SD 카드나 Wi-Fi로 설치합니다. |
| Windows, Linux, macOS | 창, 입력, 파일을 SDL3로 처리합니다. 에디터도 여기서 실행됩니다. |
| Web | 같은 프로젝트를 Emscripten으로 빌드해 브라우저에서 플레이하는 페이지로 만듭니다. |

Deki는 부동소수점을 쓰므로 하드웨어 FPU가 있는 칩에서 가장 잘 돌아갑니다. 버전은 0.x이므로 API는 아직 릴리스마다 바뀝니다.
