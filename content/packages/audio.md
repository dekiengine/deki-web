---
title: "deki-audio"
card: "Sound and music in your game, on computers and devices."
slug: "audio"
category: "peripheral"
summary: "Sound and music: import .wav, .ogg and .mp3 files, play many at once, and hear them on computers, handhelds and boards with a speaker."
repo: "https://github.com/dekiengine/deki-audio"
depends:
  - deki-i2s
chip: "MAX98357"
bus: "I²S"
cover: "/img/packages/audio.png"
---
Drop a `.wav`, `.ogg` or `.mp3` file in the project and it becomes an Audio asset, converted for each target as it builds: computers get it at full quality, boards get it smaller at their speaker's rate, and long music streams from storage instead of filling memory. The **Audio Player** component plays it, with volume, pitch, loop and Play On Start, and Spatial sound gets quieter away from the **Audio Receiver**. A mixer plays many sounds at once, and game code can call `DekiAudio::PlayOnce`.

From 0.50 the sound plays in the editor's Play view and on computers (`deki-sdl3-integration`), on the Anbernic RG40XX H, on Tactility devices at the device's own volume, and on boards with a MAX98357 amplifier over I&sup2;S.

Every component it adds, every exported property and its changelog are in
the [deki-audio reference](https://dekiengine.github.io/deki-audio/).
