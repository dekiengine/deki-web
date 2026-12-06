---
title: "Deki Engine"
card: "一个引擎和编辑器，面向小设备和桌面。"
category: "Engine"
summary: "一个引擎和它的编辑器，为小设备和桌面制作游戏、应用或任何别的东西。免费开源。"
lede: "为小设备制作游戏、应用或任何别的东西。在编辑器里布置场景，用 C++ 编写组件，按下运行，再发送到你的设备上。"
download_label: "下载 {os} 版"
meta: "版本 {version} · 免费开源 (Apache 2.0)"
all_downloads: "全部下载"
getting_started: "快速入门"
first_game: "做你的第一个游戏"
first_app: "做你的第一个应用"
source: "源代码"
ai: "AI 代理"
windows_note: "解压到任意位置并运行 `DekiEditor`。其中已包含编译器,无需再安装其他东西。在 Windows 上如果 SmartScreen 发出警告,请按 **更多信息**,再按 **仍要运行**:此版本尚未进行代码签名。"
shot_alt: "打开演示项目的 Deki 编辑器"
cta_title: "开始制作"
aliases: ["editor"]
makes_title: "游戏、应用，或任何别的东西"
makes:
  - title: "游戏"
    text: "精灵、Tiled 地图、物理、粒子、状态机和 3D。这个农场在 T-Deck 上以每秒 60 帧运行。"
    image: "/img/news/farm-tdeck.png"
    alt: "引擎绘制的农场游戏"
  - title: "应用和界面"
    text: "按钮、列表、滑块和任意字体的文字，背后还有 Wi-Fi、BLE、GPS 和 LoRa：可以是仪表盘、徽章或工具。"
    image: "/img/news/widgets-tdeck.png"
    alt: "带按钮、选择器和文字的界面"
  - title: "任何别的东西"
    text: "每个部分都是一个包，渲染器也不例外。去掉它，Deki 就是一个小核心，可以做完全没有屏幕的服务。"
    image: "/img/engine/core-and-packages.png"
    alt: "周围环绕着包的引擎核心"
examples_title: "用 Deki 做的"
examples:
  - title: "Tiny Farm"
    text: "第一篇指南里做的游戏。种萝卜，叠成摇摇晃晃的一摞搬走，到谷仓卖掉。"
    image: "/img/news/farm-web.png"
    alt: "谷仓旁农场上的女孩"
    url: "/play/farm/"
    link: "玩一下"
  - title: "计时器"
    text: "第二篇指南里做的应用：一个带表盘、滑块和按钮的倒计时。"
    image: "/img/news/first-app.png"
    alt: "一个倒计时器，带表盘、滑块和停止按钮"
    url: "docs:guide-first-app.html"
    link: "阅读指南"
  - title: "控件"
    text: "按钮、选择器、对话框、文字输入和图表，每一个都是放进场景里的组件。"
    image: "/img/news/widgets-pickers.png"
    alt: "一个带步进器、下拉框和日期选择器的界面"
    url: "blog/deki-0-22-widgets/"
    link: "阅读文章"
  - title: "物理"
    text: "箱子能堆叠，绳子会摆动，门绕着铰链转。在每台机器上表现都一样。"
    image: "/img/news/physics.webp"
    alt: "落在斜坡上的形状、一根绳子和一摞箱子"
    url: "docs:guide-physics.html"
    link: "阅读指南"
features:
  - title: "所见即设备所绘"
    text: "在场景中放置精灵、文本、粒子和瓦片地图。运行模式使用与设备相同的渲染器和真实屏幕尺寸,不会有意外。"
    image: "/img/editor-sceneview.png"
    alt: "显示菜单的场景视图"
  - title: "代码自带检视器"
    text: "给字段加上 `DEKI_EXPORT`,它就会以合适的控件出现在检视器中:滑块、取色器、资源选择器。无需注册。"
    image: "/img/editor-inspector.png"
    alt: "显示组件字段的检视器"
  - title: "运行时修改代码"
    text: "保存代码并回到编辑器,它会在场景继续运行的同时重新构建并加载。"
    image: "/img/news/live-tweak.png"
    alt: "在编辑器中运行的游戏"
  - title: "一键发送到设备"
    text: "选择设备并按 **构建并烧录**,构建面板会编译应用或游戏并发送过去。"
    image: "/img/editor-build.png"
    alt: "选择了设备的构建面板"
  - title: "一个项目,任意屏幕"
    text: "每台设备都以自己的分辨率绘制,摄像机决定显示多少世界。"
    image: "/img/news/any-screen.png"
    alt: "四种屏幕比例上的同一款游戏"
  - title: "在小芯片上也快"
    text: "一切都用软件绘制，直接画成屏幕自己的颜色格式。屏幕大部分静止时，只绘制并发送变化的部分。"
    image: "/img/engine/frames.png"
    alt: "引擎以 320×240 渲染的三帧画面"
---

## 能在哪里运行

平台也是一个包，所以一个项目可以为下面所有这些构建。

| 平台 | 说明 |
| --- | --- |
| ESP32 | 整个系列，用 ESP-IDF 构建。编辑器构建固件并烧录。目前在硬件上运行过的是 ESP32-S3。 |
| Tactility | 项目作为 Tactility 操作系统里的应用运行，而不是固件。实验性。 |
| Miyoo Mini | 一台 Linux 掌机。编辑器构建游戏并安装到 SD 卡上。 |
| Anbernic RG40XX H | 一台 Linux 掌机。编辑器构建游戏，并通过 SD 卡或 Wi-Fi 安装。 |
| Windows、Linux、macOS | 通过 SDL3 提供窗口、输入和文件。编辑器也运行在这里。 |
| Web | 同一个项目用 Emscripten 构建成可以在浏览器里玩的网页。 |

Deki 使用浮点运算，所以在带硬件 FPU 的芯片上运行得最好。版本是 0.x，所以 API 在版本之间仍会变化。
