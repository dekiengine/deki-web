---
title: "Deki 0.22: 위젯과 메모리 패널"
card: "UI 위젯 16종과 보드 메모리를 실시간으로."
slug: "deki-0-22-widgets"
date: 2026-10-31T21:00:00+01:00
brands: ["lilygo"]
author: "Jai"
summary: "UI 위젯 16개, 보드를 실시간으로 읽는 메모리 패널, 스스로 구워지는 폰트, GPU로 그리는 에디터."
cover: "/img/news/widgets-tdeck.png"
coverAlt: "T-Deck Plus에서 실행 중인 데모의 Widgets 화면: 탭, 버튼, 롤러, 네 가지로 정렬된 텍스트."
---

## 새 위젯 16개

Bar, Slider, Arc, Switch, Checkbox, LED, Spinner, Spinbox, Dropdown, List, Date Picker, Tab View, Message Box, Text Area, Keyboard, Chart.

![Pickers 탭: 스핀박스, 드롭다운, 버튼, 날짜 선택기](/img/news/widgets-pickers.png)

- 모양은 다른 오브젝트처럼 부품을 선택해서 바꿉니다.
- 어느 보드에서나, 어느 색 형식에서나 같은 모습입니다.
- Tab과 화살표 키로 이동하며, T-Deck에서는 트랙볼로 이동합니다.
- 빌드에는 게임이 쓰는 위젯만 들어갑니다.

![Pickers 탭 위에 "Leave the level?"이라고 묻는 메시지 상자](/img/news/widgets-dialog.png)

가이드: [UI 위젯](https://dekiengine.github.io/docs/ko/guide-ui-widgets.html), [LVGL에서 오셨다면](https://dekiengine.github.io/docs/ko/guide-coming-from-lvgl.html).

## 메모리 패널

플래시하기 전에 씬이 타깃마다 RAM을 얼마나 쓰는지 알 수 있습니다. USB로 보드를 연결하면 실제 사용량, 최고치, 어떤 코드가 할당했는지 볼 수 있습니다.

![T-Deck용 Widgets 씬의 메모리 패널: 내부 173 KB, 외부 126 KB, 가장 큰 항목은 프레임 버퍼와 폰트 아틀라스](/img/news/memory-panel.png)

## 그 밖의 새 기능

- **폰트가 스스로 구워집니다.** 크기를 입력하면 에디터가 굽습니다.
- **에디터는 OpenGL 대신 GPU로 그립니다**(Direct3D 12 또는 Vulkan). 텍스트도 더 선명합니다.
- **빌드는 낮은 우선순위로 돌고**, 여유 메모리에 맞는 만큼만 작업을 돌립니다.
- **호 굽기가 19배 빨라졌고**, 도형은 픽셀 사이에서도 테두리가 잘리지 않습니다.
- **에디터가 macOS에서 빌드됩니다**(CI). 다운로드는 아직 없습니다.

## 데모

UI와 위젯은 탭 다섯 개가 있는 하나의 Widgets 화면이 되었습니다.

![T-Deck Plus에서 실행 중인 데모 메뉴: 타일 여덟 개](/img/news/demo-menu-tdeck.png)

## 업데이트

Package Manager나 `DekiEditor --packages-update all <project>`로 모든 패키지를 0.22로 업데이트하세요.

0.22.1도 이미 나왔습니다.

- **deki-2d:** 보드에서 클리핑이 동작합니다. 전에는 모든 보드에서 Clip이 자식을 자르지 않고 그렸습니다.
- **deki-esp32-integration:** 작은 할당은 내부 RAM을 16 KB 남기고, 그 뒤로는 PSRAM을 씁니다.

[변경 기록](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) ·
[에디터 다운로드](/editor/#download)
