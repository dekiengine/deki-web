---
title: "deki-audio"
card: "게임에 효과음과 음악을. 컴퓨터와 기기 모두에서."
slug: "audio"
category: "peripheral"
summary: "효과음과 음악: .wav, .ogg, .mp3 파일을 가져와 여러 개를 동시에 재생하고, 컴퓨터, 휴대기, 스피커가 있는 보드에서 들을 수 있습니다."
repo: "https://github.com/dekiengine/deki-audio"
depends:
  - deki-i2s
chip: "MAX98357"
bus: "I²S"
cover: "/img/packages/audio.png"
---
`.wav`, `.ogg`, `.mp3` 파일을 프로젝트에 넣으면 Audio 에셋이 되고, 빌드할 때마다 대상마다 변환됩니다. 컴퓨터에는 그대로, 보드에는 스피커의 레이트에 맞춰 작게 들어가며, 긴 음악은 메모리를 채우지 않고 저장소에서 스트리밍합니다. **Audio Player** 컴포넌트가 볼륨, 피치, 반복, Play On Start로 재생하고, Spatial 소리는 **Audio Receiver**에서 멀어질수록 작아집니다. 믹서가 여러 소리를 동시에 재생하고, 게임 코드에서는 `DekiAudio::PlayOnce`를 부를 수 있습니다.

0.50부터 에디터의 Play 뷰와 컴퓨터(`deki-sdl3-integration`), Anbernic RG40XX H, Tactility 기기(기기의 볼륨으로), I&sup2;S MAX98357 앰프가 있는 보드에서 소리가 납니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-audio 레퍼런스](https://dekiengine.github.io/deki-audio/ko/)에 있습니다.
