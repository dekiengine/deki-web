---
title: "Deki 0.22:控件和内存面板"
card: "16 个 UI 控件，实时查看开发板内存。"
slug: "deki-0-22-widgets"
date: 2026-10-31T21:00:00+01:00
brands: ["lilygo"]
author: "Jai"
summary: "16 个 UI 控件、实时读取开发板的内存面板、自动烘焙的字体,以及用 GPU 绘制的编辑器。"
cover: "/img/news/widgets-tdeck.png"
coverAlt: "在 T-Deck Plus 上运行的演示 Widgets 界面:标签页、按钮、滚轮和四种对齐方式的文字。"
---

## 16 个新控件

Bar、Slider、Arc、Switch、Checkbox、LED、Spinner、Spinbox、Dropdown、List、Date Picker、Tab View、Message Box、Text Area、Keyboard 和 Chart。

![Pickers 标签页:数字框、下拉框、按钮和日期选择器](/img/news/widgets-pickers.png)

- 和其他对象一样,选中控件的部件就能改外观。
- 在每块开发板、每种颜色格式下看起来都一样。
- 用 Tab 和方向键切换,T-Deck 上用轨迹球。
- 构建里只包含游戏用到的控件。

![Pickers 标签页上方的消息框,询问"Leave the level?"](/img/news/widgets-dialog.png)

指南:[UI 控件](https://dekiengine.github.io/docs/zh/guide-ui-widgets.html)和[从 LVGL 过来](https://dekiengine.github.io/docs/zh/guide-coming-from-lvgl.html)。

## 内存面板

烧录之前,就能知道场景在每个目标上要用多少 RAM。通过 USB 连接开发板时,可以看到实际用量、峰值,以及是哪段代码分配的。

![T-Deck 上 Widgets 场景的内存面板:内部 173 KB,外部 126 KB,最大的是帧缓冲和字体图集](/img/news/memory-panel.png)

## 其他新功能

- **字体自动烘焙。** 输入字号,编辑器就会烘焙。
- **编辑器用 GPU 绘制**(Direct3D 12 或 Vulkan),不再用 OpenGL,文字也更清晰。
- **构建以低优先级运行**,任务数只取空闲内存装得下的数量。
- **圆弧烘焙快了 19 倍**,图形落在像素之间时边缘也不会被截断。
- **编辑器可以在 macOS 上构建**(CI)。暂时还没有下载。

## 演示

UI 和控件合并成一个有五个标签页的 Widgets 界面。

![在 T-Deck Plus 上运行的演示菜单:八个图块](/img/news/demo-menu-tdeck.png)

## 更新

在 Package Manager 中或用 `DekiEditor --packages-update all <project>` 把所有包更新到 0.22。

0.22.1 也已经发布:

- **deki-2d:** 裁剪在开发板上生效了。以前在每块开发板上,Clip 都没有裁剪它的子对象。
- **deki-esp32-integration:** 小的分配会留出 16 KB 内部 RAM,之后改用 PSRAM。

[更新日志](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) ·
[下载编辑器](/editor/#download)
