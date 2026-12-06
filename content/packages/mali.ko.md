---
title: "deki-mali"
card: "Arm Mali GPU에서 셰이더마다 드는 비용."
slug: "mali"
category: "other"
summary: "Arm Mali GPU용 게임을 위한 도구입니다. Arm의 Mali Offline Compiler로 셰이더마다 드는 비용을, 보드에서는 GPU 자체 카운터로 매 프레임 GPU가 한 일을 보여 줍니다."
repo: "https://github.com/dekiengine/deki-mali"
status: "experimental"
depends:
  - deki-rendering
cover: "/img/packages/mali.png"
---
**Tools > Rendering > Shader Cost**를 열고 `.shader`를 고르세요. 보드가 지정한 Mali GPU를 기준으로, 픽셀 하나와 버텍스 하나에 드는 사이클, 스레드 하나가 쓰는 레지스터, 메모리로 스필하는지, 연산 중 얼마가 하프 정밀도로 도는지를 보여 줍니다. 행에 마우스를 올리면 무엇이 병목인지 알려 줍니다.

수치는 Arm Performance Studio에 들어 있는 Arm의 Mali Offline Compiler, `malioc`에서 옵니다. Arm에서 무료로 받을 수 있지만, Arm의 라이선스상 Deki가 함께 배포할 수 없으므로 직접 설치하세요. Deki는 PATH나 Arm 설치 프로그램이 넣는 위치에서 찾습니다.

보드에서는 `device_timing`이 측정하는 동안 개발 빌드가 GPU 자체 카운터를 읽습니다. 바쁜 사이클, 오버드로, 깊이 테스트가 버린 픽셀, 남은 삼각형과 컬링된 삼각형, 프레임마다 읽고 쓴 메모리입니다. 씬에 넣을 것은 없고, Arm 라이브러리 없이 드라이버를 직접 읽습니다. 지금 지원하는 것은 Anbernic RG40XX H의 Mali-G31입니다.

에이전트는 `shader_cost`와 `device_timing`에서 같은 수치를 JSON으로 받습니다.

실험적인 패키지로, 0.50에서 새로 나왔습니다. 모든 도구와 변경 로그는 [deki-mali 레퍼런스](https://dekiengine.github.io/deki-mali/ko/)에 있습니다.
