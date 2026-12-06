---
title: "deki-miyoo-boards"
card: "为 Miyoo Mini 构建并安装游戏。"
slug: "miyoo-boards"
category: "platform"
chip: "ARM Cortex-A7"
summary: "将 Miyoo Mini 作为构建目标。在构建面板中选择它：Build 生成用于 Miyoo 菜单的应用，Install 将其放到掌机的 SD 卡上，无论是原厂固件还是 Onion OS，应用都会出现在 Apps 中。"
repo: "https://github.com/dekiengine/deki-miyoo-boards"
depends:
  - deki-input
cover: "/img/packages/miyoo-boards.png"
faq:
  - q: "能为 Miyoo Mini 做游戏吗？"
    a: "能。Deki 的编辑器会为 Miyoo Mini 构建游戏并安装到 SD 卡上，在原厂固件和 Onion OS 的 Apps 里都能看到。游戏是用 Arm 交叉编译器构建的 Linux 程序，编译器由编辑器自己下载。这个软件包从 Deki 0.30 起出现在软件包管理器里。"
  - q: "Miyoo Mini 能跑 3D 游戏吗？"
    a: "能。deki-3d 的软件光栅器把工作分给 Miyoo Mini 的两个核心：一个有光照、带纹理的 6,000 个三角形的场景保持每秒 60 帧，13,000 个三角形的场景保持 30 帧。"
  - q: "还有什么不能用？"
    a: "声音、电池和亮度。已在 Onion OS 上测试，原厂固件预计也一样能用。工具链目前只为 Windows 固定了版本。"
---
掌机也是一个包。Miyoo Mini 在双核 ARM Cortex-A7 和 640x480 屏幕上运行 Linux，游戏是用 Arm 交叉编译器为它构建的 Linux 程序。编译器由编辑器自行下载并校验。

| 目标 | 掌机 | 屏幕 | 输入 |
| --- | --- | --- | --- |
| `miyoo_mini` | Miyoo Mini，原厂固件或 Onion OS | 320x240，32 位色，2 倍显示到 640x480 面板 | 按键和方向键作为按键，通过 `deki-input` |

游戏以面板原生的 32 位色绘制 320x240 的画面。一个独立线程用 CPU 的 NEON 向量单元把每一帧放大到面板的帧缓冲区，并按游戏启动时测得的面板刷新率切换显示。每一帧都完整、均匀地显示：30 FPS 的游戏显示均匀的 30 帧，比其他帧显示更久的帧会作为卡顿记录在日志中。帧率计数器统计的是面板上实际显示的帧，而不是游戏循环的次数。

`deki-3d` 的软件光栅化器把工作分给两个核心。在 Miyoo Mini 上实测，一个带光照和纹理的 6,000 三角形岛屿保持面板的 60 FPS，13,000 三角形的岛屿保持 30 FPS。

**Install** 把应用复制到读卡器中的卡上：可移动驱动器中的每张 Miyoo 卡都会列出，并注明是原厂固件还是 Onion（已在 Onion 上测试，原厂固件预计同样可用），每个文件在替换旧应用之前都会读回并校验，因此中途拔出卡时旧应用仍然保留。

从 Deki 0.30 起可在包管理器中获取。工具链目前只支持 Windows，声音、电池和亮度尚未完成。详情见 [README](https://github.com/dekiengine/deki-miyoo-boards#readme)。
