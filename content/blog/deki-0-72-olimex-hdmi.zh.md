---
title: "Deki 0.72：Olimex ESP32-P4-PC 支持 HDMI、键盘和鼠标"
card: "Deki 现在能在一台小电脑上运行：HDMI 显示器、USB 键盘和鼠标，还有一块会展示自己线路的开发板。"
slug: "deki-0-72-olimex-hdmi"
date: 2027-01-01T03:20:00+01:00
draft: false
author: "Jai"
summary: "Olimex ESP32-P4-PC 成为新的构建目标，支持 HDMI 画面、USB 键盘和鼠标、声音和以太网。在 24 位屏幕上，各种格式的图片都能快速绘制，鼠标滚轮也可以滚动列表。"
cover: "/img/news/olimex-explorer.png"
coverAlt: "深色屏幕上的 Olimex ESP32-P4-PC 地图：中间的 ESP32-P4 的线路亮起蓝色、橙色和绿色，旁边的面板列出它连接的部件。"
---

以前，Deki 运行在自带屏幕的开发板上。**[Olimex ESP32-P4-PC](https://www.olimex.com/Products/IoT/ESP32-P4/ESP32-P4-PC/open-source-hardware)** 不一样：像电脑一样，接上显示器、键盘和鼠标就能用。它是一块搭载 ESP32-P4 的开源硬件开发板，从这个版本起可以作为构建目标。

## 会介绍自己的开发板

上面的画面来自一个在这块开发板上运行的程序，它把开发板自己画在显示器上。它是用 Olimex 公开的设计文件制作的（这张图是在电脑上运行同一个程序保存的）。

- **用鼠标拖动和缩放，** 浏览整块开发板。
- **点击一个部件，** 它真实的线路就会从那里向外亮起，地线是绿色。
- **查看铜层，** 可以一层一层地看。

在 1280x720、24 位色下，拖动时保持每秒 60 帧。点亮处理器的全部线路不到一秒，这段时间约为每秒 38 帧。整个项目已在 [GitHub](https://github.com/dekiengine/olimex-board-explorer) 上公开。

{{< shot src="/img/news/olimex-copper.png" alt="用红色和蓝色显示的 ESP32-P4-PC 四个铜层，每层都有开关按钮" >}}开发板的铜层，来自 [Olimex 的设计文件](https://github.com/OLIMEX/ESP32-P4-PC)（CERN-OHL-S）。{{< /shot >}}

## 能用的功能

安装 **deki-olimex-boards**，然后在构建面板里选择这块开发板。

- **HDMI：** 1280x720 或 800x600，24 位色。
- **USB 键盘和鼠标：** 四个接口都可以用。键盘布局有 23 种可选，也能输入带重音的字母。
- **以太网：** 使用新的 **deki-ethernet** 包。它和 BOOT 按键共用一个引脚，所以只能二选一。
- **耳机接口和 microSD 卡槽。**

其中有三项我还没有充分测试：插上网线的以太网、真正的 microSD 卡，以及用耳机听声音。如果你试过，请[告诉我结果](https://github.com/dekiengine/deki-editor/issues)。

**有一个已知问题。** 我的开发板是 Rev C，当两个核心不停地绘制时，它偶尔会死机。10 秒后 Deki 会自动重启它。原因还不清楚，我也没有在 Rev D 上试过。

## 所有开发板

- **每种图片在每种屏幕上都画得快。** 以前大多数图片只有在 16 位屏幕上才有快速代码。现在 24 位和 32 位屏幕也有了，渐变也不再出现色阶。
- **256 色图片** 占用的内存只有 24 位图片的三分之一。
- **鼠标滚轮** 可以滚动列表和下拉框。右键和中键成为独立的事件，在编辑器的Play 视图里也能用。
- **状态机新增四个动作：** Key、Touching、Move 和 Next Frame。Set Property 可以把变量写进文字，例如“Score: 3”。
- **只在图里使用的声音和动画** 现在会随程序进入设备。以前它们会被漏掉。
- **显示小数的 Tactility 应用** 又可以构建了。

## 更新之前

- **先把编辑器更新到 0.72.0，再从** **包管理器 → 更新** **一起更新各个包。**
- **在桌面上，现在只有左键算点击。** 以前点右键也会按下下面的按钮。
- **deki-fsm 需要** 这个版本的 deki-rendering 和 deki-input。
- **这个版本在开发板中只在 ESP32-P4-PC 上实际运行过。** 如果你的开发板有什么不对，请[告诉我](https://github.com/dekiengine/deki-editor/issues)。

[更新日志](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [下载编辑器](/zh/editor/#download)
