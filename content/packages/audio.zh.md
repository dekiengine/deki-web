---
title: "deki-audio"
card: "给游戏加上音效和音乐，电脑和设备上都能听。"
slug: "audio"
category: "peripheral"
summary: "音效和音乐：导入 .wav、.ogg 和 .mp3 文件，同时播放多个声音，在电脑、掌机和带扬声器的板子上都能听到。"
repo: "https://github.com/dekiengine/deki-audio"
depends:
  - deki-i2s
chip: "MAX98357"
bus: "I²S"
cover: "/img/packages/audio.png"
---
把 `.wav`、`.ogg` 或 `.mp3` 文件放进项目，它就成为一个 Audio 资源，并在每次构建时按目标转换：电脑拿到原样的声音，板子拿到按扬声器采样率缩小的版本，长音乐从存储中流式读取，不占满内存。**Audio Player** 组件负责播放，可设音量、音高、循环和 Play On Start；Spatial 声音离 **Audio Receiver** 越远越小。混音器能同时播放多个声音，游戏代码可以调用 `DekiAudio::PlayOnce`。

从 0.50 起，声音可以在编辑器的 Play 视图和电脑上（`deki-sdl3-integration`）、Anbernic RG40XX H、Tactility 设备（使用设备自己的音量）以及通过 I&sup2;S 接 MAX98357 功放的板子上播放。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-audio 参考文档](https://dekiengine.github.io/deki-audio/zh/) 中。
