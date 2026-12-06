---
title: "deki-desktop-integration"
card: "Windows, Linux, macOS, 브라우저용으로 빌드."
slug: "desktop-integration"
category: "platform"
summary: "Desktop과 Web 대상: 게임을 Windows, Linux, macOS용 프로그램으로, 또는 Emscripten으로 브라우저에서 플레이하는 웹 페이지로 빌드합니다."
repo: "https://github.com/dekiengine/deki-desktop-integration"
cover: "/img/packages/desktop-integration.png"
---
`deki-esp32-integration`의 데스크톱 판입니다. Windows, Linux, macOS에서 메모리와 파일 시스템을 설정합니다. 창과 입력은 `deki-sdl3-integration`이 더합니다.

0.40부터는 **Web** 대상도 있습니다. 빌드 패널에서 Web을 고르고 Build & Open in Browser를 누르면, 같은 프로젝트가 Emscripten으로 웹 페이지로 빌드되어 브라우저에서 열립니다. Emscripten은 처음 한 번 에디터가 설치하고(약 2 GB), 페이지의 파일은 어느 웹사이트에나 올릴 수 있습니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-desktop-integration 레퍼런스](https://dekiengine.github.io/deki-desktop-integration/ko/)에 있습니다.
