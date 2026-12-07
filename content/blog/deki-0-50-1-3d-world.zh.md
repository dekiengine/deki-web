---
title: "Deki 0.50.1：掌机上的 3D 世界、声音和两块新开发板"
card: "用 GPU 绘制的地形、天空、树和草，处处都有声音，还有 PicoCalc 和 CrowPanel。"
slug: "deki-0-50-1-3d-world"
date: 2026-12-06T14:35:00+01:00
brands: ["anbernic", "clockworkpi", "elecrow"]
draft: false
author: "Jai"
summary: "七个新包搭出一个有山、水、天空、树和草的 3D 世界，在 Anbernic RG40XX H 上以 30 fps 运行。游戏现在有声音了，ClockworkPi PicoCalc 和 Elecrow CrowPanel 9\" 也成了构建目标。"
cover: "/img/news/sky-camp-rg40xx.jpg"
coverAlt: "Anbernic RG40XX H 上的湖边营地：草地上有帐篷、旗子和木桶，后面是松林和雪山，30 fps。"
---

这次的发布很大：能在掌机上运行的 3D 世界，每个游戏都有声音，两块新开发板，以及查看一帧的时间花在哪里的新工具。

## 掌机上的 3D 世界

七个新包搭建户外世界，全部用 GPU 绘制，并在 Anbernic RG40XX H 上测量过。封面里的营地在它上面以每秒 30 帧运行，山、湖、树、草和阴影都算在内。

{{< shot src="/img/news/sky-lake-rg40xx.jpg" alt="湖边一座用原木和条纹布搭成的棚子，后面是岩石山壁和雪峰，在 RG40XX H 上" >}}在 RG40XX H 上，640x480。{{< /shot >}}

- **deki-terrain：** 由高度图生成的地面，带八个可绘制的图层，场景视图里的笔刷，有倒影和岸边的水，还有山的阴影。
- **deki-sky：** 有一天中的时间、云、太阳、月亮和星星、雾和天气的天空，还有用于整个场景的 Stylized 风格。
- **deki-placement：** 用笔刷在地面上铺岩石、树和道具。它们按批次绘制，带细节层次（LOD），所以一片森林也不费力。
- **deki-trees：** 由几个数字长出来的树。自带 Oak、Aspen、Tupelo 和 Fir，也可以做你自己的。
- **deki-grass：** 相机周围的草，每片草叶都是实体，会随风弯曲。在 RG40XX H 上每帧占用 CPU 1.8 ms。
- **deki-impostors：** 远处的树和物体画成一张带光照的卡片，在 Impostor Baker 窗口里烘焙。
- **deki-mali：** 在运行之前就告诉你每个着色器在 Arm Mali GPU 上的开销。

它们是实验性的：设置和文件格式还可能改变。

**每个设备有自己的设置。** 掌机可以把地面画得比电脑上稍粗一些，或者更早显示远处的模型，而场景文件保持不变。开发板包附带它的设备承受得起的设置，Project Settings 按设备显示和编辑这些设置。

## 声音

**deki-audio** 重写了。把 `.wav`、`.ogg` 或 `.mp3` 文件放进项目，它就成为一个 Audio 资源。编辑器在构建时为每个目标转换它：电脑上是完整音质，开发板的扬声器用更小的版本，长音乐用流式播放，不占满内存。

- **Audio Player** 负责播放，可设音量、音高、循环和 Play On Start。Spatial 声音离 **Audio Receiver** 越远越小。
- **同时播放多个声音**，为扬声器混音并重采样。
- **到处都能播放：** 编辑器的播放视图、电脑、RG40XX H、使用设备自身音量的 Tactility 设备，以及像 T-Deck 这样带 MAX98357 功放的开发板。
- **Deki 自己的 MP3 解码器**，逐个采样与 Windows 的解码器对比过。

## RG40XX H 用 GPU 绘制

掌机的 Mali-G31 现在通过 OpenGL ES 3 绘制每一帧：精灵、文字、3D、灯光和屏幕效果。如果 GPU 起不来，就像以前一样由 CPU 绘制。声音从扬声器和耳机播放，以启动器的音量开始并跟随音量键，游戏启动或退出时没有爆音。

## 两块新开发板

[![ClockworkPi](/img/clockworkpi-logo.png)](https://www.clockworkpi.com/)

**ClockworkPi PicoCalc**，Deki 的第一台 Raspberry Pi Pico 设备。感谢 [ClockworkPi](https://www.clockworkpi.com/) 寄来。屏幕、键盘、两个背光、电池和 SD 卡都能用。Build 生成一个 `.uf2`，Flash 通过 USB 写入 Pico。3D 地牢游戏 Pocket Dungeon 在随附的 Pico 上以 32 fps 运行。背后的 Pico SDK 构建 `deki-raspberrypi-integration` 适用于 RP2040 和 RP2350 开发板。

[![Elecrow](/img/elecrow-logo.png)](https://www.elecrow.com/)

**Elecrow CrowPanel Advanced 9"**，Deki 的第一块 ESP32-P4 开发板。感谢 [Elecrow](https://www.elecrow.com/) 寄来。1024x600 触摸屏，显示、触摸和 Wi-Fi 都已为你设置好。Tiny Farm 在它上面以 44 fps 运行。

## 看看时间花在哪里

- **Frame Debugger：** 把一帧按绘制逐个拆开，显示每次绘制的 GPU 时间。在桌面和设备上都能用：在构建面板里勾选 **Development Build**，它就会通过连接获取设备的帧。
- **Profiler 的 Timeline：** 把一帧按时间展开，CPU 在上，GPU 在下，引擎和包自己的步骤都标有名字。
- **着色器开销：** 着色器的检查器会显示它在设备 GPU 上的开销。
- **着色器里的 `half`** 现在是 16 位运算，Mali 和其他手机 GPU 运行它的速度是两倍。

## 更多

- **任意大小的文字。** 字体在设备上按轮廓绘制，所以一种字体就能覆盖所有大小。
- **FPS Counter**，在屏幕上显示帧率的组件。
- **墨水屏预览：** 场景视图和播放视图可以把游戏显示成黑白、4 级或 16 级灰度，或者黑、白、红三色。
- **Tactility：** HTTP 下载、通过 Tactility 的无线电收发 LoRa，以及按设备音量播放的游戏声音。
- **新的 Deki 标志**出现在编辑器里。

## 更新之前

- **先把编辑器更新到 0.50.1，再在包管理器里更新所有包。** 大多数包只能在这个编辑器上运行，所以旧版编辑器会保留它们之前的版本。
- **更新一个包时，会一并添加它新版本需要的东西。** 在 T-Deck 上，这会装上扬声器用的 deki-audio。
- **第一次打开项目时，着色器会重新编译。**
- **deki-lovyangfx-integration 已弃用。** 请改用 deki-display，它驱动同样的屏幕。

[更新日志](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [下载编辑器](/zh/editor/#download)
