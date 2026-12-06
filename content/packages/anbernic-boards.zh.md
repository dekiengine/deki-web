---
title: "deki-anbernic-boards"
card: "为 Anbernic RG40XX H 构建并安装游戏。"
slug: "anbernic-boards"
category: "platform"
chip: "ARM Cortex-A53"
summary: "将 Anbernic RG40XX H 作为构建目标。在构建面板中选择它：Build 生成用于掌机原厂固件的应用，Install 将其放到 SD 卡上或通过 Wi-Fi 发送过去，应用会出现在 Apps 列表中。"
repo: "https://github.com/dekiengine/deki-anbernic-boards"
depends:
  - deki-input
  - deki-rendering
cover: "/img/packages/anbernic-boards.png"
faq:
  - q: "能为 Anbernic RG40XX H 做游戏吗？"
    a: "能。Deki 的编辑器会为 RG40XX H 的原厂固件构建游戏，并安装到 SD 卡上或通过 Wi-Fi 安装，游戏会出现在 Apps 列表中。游戏是用 Arm 交叉编译器构建的 Linux 程序，编译器由编辑器自己下载。这个软件包从 Deki 0.40 起出现在软件包管理器里。"
  - q: "有多快？"
    a: "第一个游戏指南里的农场是一张四层的等距地图，在 640x480 的屏幕上以两倍大小绘制，以面板的每秒 60 帧运行。"
  - q: "还有什么不能用？"
    a: "电池、亮度、振动和 HDMI 输出。声音从 Deki 0.50 起可用。工具链目前只为 Windows 固定了版本。"
---
掌机也是一个包。Anbernic RG40XX H 在 Allwinner H700（四个 ARM Cortex-A53 核心）上运行 Linux，有 640x480 屏幕、按键和两根摇杆。游戏是用 Arm 交叉编译器为它构建的 Linux 程序。编译器由编辑器自行下载并校验。RG40XX H 由 Anbernic 提供。

| 目标 | 掌机 | 屏幕 | 输入 |
| --- | --- | --- | --- |
| `anbernic_rg40xx_h` | Anbernic RG40XX H，原厂固件 | 640x480，32 位色，即面板的原生尺寸 | 按键、方向键和左摇杆作为按键，两根摇杆作为摇杆，通过 `deki-input` |

游戏以面板原生的 640x480 绘制，并交给一个独立线程。这个线程不做复制，按面板的刷新显示每一帧。以两倍大小绘制的像素画，在打开相机的 Pixel Perfect 后，每次移动一个屏幕像素。

**Install** 把应用复制到读卡器中的卡上，或者在卡仍插在掌机里时通过 Wi-Fi 发送过去：给平台填上掌机的地址，编辑器就会用你的 SSH 密钥登录。无论哪种方式，每个文件在替换旧应用之前都会校验，启动应用的脚本最后放入，不是编辑器安装的应用不会被动到。

从 0.50 起由 GPU 绘制游戏：掌机的 Mali-G31 通过 OpenGL ES 3 生成每一帧，精灵、文字、3D 网格、灯光和屏幕效果都由它绘制；GPU 起不来时由 CPU 接手。`deki-audio` 的声音从扬声器和耳机播放，以启动器的音量开始，并跟随音量键。

从 Deki 0.40 起可在包管理器中获取。工具链目前只支持 Windows，电池和亮度是下一步。详情见 [README](https://github.com/dekiengine/deki-anbernic-boards#readme)。
