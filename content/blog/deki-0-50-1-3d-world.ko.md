---
title: "Deki 0.50.1: 휴대용 게임기에서 도는 3D 세계, 소리, 그리고 새 보드 두 개"
card: "GPU로 그리는 지형, 하늘, 나무, 풀. 어디서나 나는 소리. 그리고 PicoCalc와 CrowPanel."
slug: "deki-0-50-1-3d-world"
date: 2026-12-06T14:35:00+01:00
brands: ["anbernic", "clockworkpi", "elecrow"]
draft: false
author: "Jai"
summary: "새 패키지 일곱 개로 산, 물, 하늘, 나무, 풀이 있는 3D 세계를 만들고, Anbernic RG40XX H에서 30fps로 돌아갑니다. 이제 게임에서 소리가 나고, ClockworkPi PicoCalc와 Elecrow CrowPanel 9\"가 빌드 대상이 되었습니다."
cover: "/img/news/sky-camp-rg40xx.jpg"
coverAlt: "Anbernic RG40XX H 화면 속 호숫가 캠프: 풀밭 위의 텐트, 깃발, 나무통, 뒤로는 소나무 숲과 눈 덮인 산, 30fps."
---

이번 릴리스는 큽니다. 휴대용 게임기에서 도는 3D 세계, 모든 게임의 소리, 새 보드 두 개, 그리고 한 프레임의 시간이 어디에 쓰이는지 보는 새 도구들.

## 휴대용 게임기에서 도는 3D 세계

새 패키지 일곱 개가 야외 세계를 만듭니다. 모두 GPU로 그리고, Anbernic RG40XX H에서 측정했습니다. 표지의 캠프는 산, 호수, 나무, 풀, 그림자까지 포함해 이 기기에서 초당 30프레임으로 돌아갑니다.

{{< shot src="/img/news/sky-lake-rg40xx.jpg" alt="호숫가에 통나무와 줄무늬 천으로 지은 쉼터, 뒤로는 바위 산벽과 눈 덮인 봉우리, RG40XX H에서" >}}RG40XX H에서, 640x480.{{< /shot >}}

- **deki-terrain:** 하이트맵으로 만드는 지면과 칠할 수 있는 레이어 여덟 개, 씬 뷰의 브러시, 반사와 물가가 있는 물, 그리고 산의 그림자.
- **deki-sky:** 하루의 시간, 구름, 해, 달, 별, 안개, 날씨가 있는 하늘, 그리고 씬 전체에 쓰는 Stylized 룩.
- **deki-placement:** 바위, 나무, 소품을 브러시로 지면 위에 칠합니다. 묶어서(배치) 세부 수준(LOD)을 바꿔 가며 그리기 때문에 숲도 가볍습니다.
- **deki-trees:** 숫자 몇 개로 키우는 나무. Oak, Aspen, Tupelo, Fir가 들어 있고, 직접 만들 수도 있습니다.
- **deki-grass:** 카메라 주위에 나서 바람에 휘는 풀. 잎 하나하나가 입체입니다. RG40XX H에서 CPU 비용은 프레임당 1.8ms입니다.
- **deki-impostors:** 먼 나무와 오브젝트를 조명이 적용된 카드 한 장으로 그립니다. Impostor Baker 창에서 굽습니다.
- **deki-mali:** 각 셰이더가 Arm Mali GPU에서 얼마나 드는지 실행하기 전에 알려 줍니다.

모두 실험적입니다. 설정과 파일 형식은 아직 바뀔 수 있습니다.

**기기마다 자기 설정이 있습니다.** 휴대용 게임기는 컴퓨터보다 지면을 조금 거칠게 그리거나 먼 모델을 더 일찍 보여 줄 수 있고, 씬 파일은 그대로입니다. 보드 패키지가 그 기기가 감당할 수 있는 설정을 함께 제공하고, Project Settings에서 기기별로 보고 편집합니다.

## 소리

**deki-audio**를 새로 썼습니다. `.wav`, `.ogg`, `.mp3` 파일을 프로젝트에 넣으면 Audio 에셋이 됩니다. 에디터는 빌드할 때 대상마다 변환합니다. 컴퓨터에는 최고 품질로, 보드 스피커에는 더 작게 넣고, 긴 음악은 메모리를 채우지 않고 스트리밍합니다.

- **Audio Player**가 볼륨, 피치, 반복, Play On Start로 재생합니다. Spatial 소리는 **Audio Receiver**에서 멀어질수록 작아집니다.
- **여러 소리를 동시에.** 스피커에 맞춰 믹스하고 리샘플링합니다.
- **어디서나 재생됩니다:** 에디터의 플레이 뷰, 컴퓨터, RG40XX H, 기기 자체 볼륨으로 Tactility 기기, 그리고 T-Deck처럼 MAX98357 앰프가 있는 보드에서.
- **Deki 자체 MP3 디코더.** Windows 디코더와 샘플 하나하나 비교해 확인했습니다.

## RG40XX H는 GPU로 그립니다

휴대용 게임기의 Mali-G31이 이제 모든 프레임을 OpenGL ES 3로 그립니다. 스프라이트, 텍스트, 3D, 조명, 화면 효과까지. GPU가 켜지지 않으면 전처럼 CPU가 그립니다. 소리는 스피커와 헤드폰으로 나오고, 런처의 볼륨으로 시작해 볼륨 버튼을 따르며, 게임을 시작하거나 끝낼 때 팝 소리가 나지 않습니다.

## 새 보드 두 개

[![ClockworkPi](/img/clockworkpi-logo.png)](https://www.clockworkpi.com/)

**ClockworkPi PicoCalc**, Deki의 첫 Raspberry Pi Pico 기기입니다. 보내 주신 [ClockworkPi](https://www.clockworkpi.com/)에 감사드립니다. 화면, 키보드, 두 백라이트, 배터리, SD 카드가 동작합니다. Build는 `.uf2` 하나를 만들고 Flash는 USB로 Pico에 씁니다. 3D 던전 크롤러 Pocket Dungeon이 함께 들어 있는 Pico에서 32fps로 돌아갑니다. 그 뒤에 있는 Pico SDK 빌드 `deki-raspberrypi-integration`은 RP2040과 RP2350 보드에서 동작합니다.

[![Elecrow](/img/elecrow-logo.png)](https://www.elecrow.com/)

**Elecrow CrowPanel Advanced 9"**, Deki의 첫 ESP32-P4 보드입니다. 보내 주신 [Elecrow](https://www.elecrow.com/)에 감사드립니다. 1024x600 터치 화면이며, 디스플레이, 터치, Wi-Fi가 설정되어 있습니다. Tiny Farm이 이 보드에서 44fps로 돌아갑니다.

## 시간이 어디에 쓰이는지 보기

- **Frame Debugger:** 한 프레임을 드로우 하나하나로 나누고, 드로우마다 GPU 시간을 보여 줍니다. 데스크톱과 기기 모두에서 됩니다. 빌드 패널에서 **Development Build**를 체크하면 링크를 통해 기기의 프레임을 가져옵니다.
- **Profiler의 Timeline:** 한 프레임을 시간 순으로 펼칩니다. 위에는 CPU, 그 아래에는 GPU이고, 엔진과 패키지의 단계마다 이름이 붙어 있습니다.
- **셰이더 비용:** 셰이더의 인스펙터가 기기 GPU에서 드는 비용을 알려 줍니다.
- **셰이더의 `half`는** 이제 16비트 연산입니다. Mali를 비롯한 휴대폰 GPU는 이를 두 배 빠르게 실행합니다.

## 그 밖에

- **어떤 크기의 텍스트든.** 폰트를 기기에서 윤곽선으로 그리기 때문에 폰트 하나로 모든 크기를 씁니다.
- **FPS Counter**, 화면에 프레임 레이트를 보여 주는 컴포넌트.
- **전자잉크 미리보기:** 씬 뷰와 플레이 뷰에서 게임을 흑백, 4단계나 16단계 회색, 또는 검정, 흰색, 빨강으로 보여 줄 수 있습니다.
- **Tactility:** HTTP 다운로드, Tactility의 무선을 통한 LoRa, 그리고 기기 볼륨으로 나는 게임 소리.
- **새 Deki 로고**가 에디터에 들어갔습니다.

## 업데이트하기 전에

- **에디터를 0.50.1로 업데이트한 다음, 패키지 관리자에서 모든 패키지를 업데이트하세요.** 대부분의 패키지는 이 에디터에서만 동작하므로, 이전 에디터에서는 예전 버전이 그대로 남습니다.
- **패키지를 업데이트하면 새 버전에 필요한 것도 함께 추가됩니다.** T-Deck에서는 스피커용 deki-audio가 들어옵니다.
- **셰이더는 프로젝트를 처음 열 때 다시 컴파일됩니다.**
- **deki-lovyangfx-integration은 지원 중단되었습니다.** 같은 화면을 구동하는 deki-display를 쓰세요.

[변경 내역](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [에디터 다운로드](/ko/editor/#download)
