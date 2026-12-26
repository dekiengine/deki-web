---
title: "Deki 0.71：更流畅的列表、即点即开的弹窗，以及全新的 Home Assistant 面板"
card: "列表和弹窗不再需要重画页面。面向 CrowPanel 9\" 的 Home Assistant 面板换上了陶瓷质感的新外观。"
slug: "deki-0-71-home-assistant-panel"
date: 2026-12-27T00:30:00+01:00
draft: false
author: "Jai"
summary: "在 ESP32-P4 的大屏幕上，列表滚动和弹窗打开都不再重画页面。Wi-Fi 连接更稳定，面向 Elecrow CrowPanel 9\" 的开源 Home Assistant 面板也重新设计了。"
cover: "/img/news/home-panel-0-71.png"
coverAlt: "Elecrow CrowPanel Advanced 9\" 上的 Home Assistant 面板：陶瓷质感的磁贴，有摄像头、时钟、音乐、购物清单、场景、灯光和暖气。"
---

Deki 0.71 的重点是大触摸屏：列表、弹窗，以及内容很多的页面。面向 Elecrow CrowPanel Advanced 9"（ESP32-P4）的 Home Assistant 面板也随之重新设计。

## 全新的 Home Assistant 面板

{{< youtube-short id="7cxdGIcXl3I" title="在 Elecrow CrowPanel Advanced 9\" 上运行的 Home Assistant 面板" >}}

**[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard)** 是一个开源的墙面面板，用于你自己的 [Home Assistant](https://www.home-assistant.io)。

- **陶瓷质感的外观。** 为磁贴选一种颜色，为按钮选一种颜色，浅色深色都可以。
- **支持 30 多种设备：** 灯光、窗帘、暖气、门锁、摄像头、音箱、扫地机、购物清单等等。
- **以 Home Assistant 为准。** 在那里添加或改名，面板会跟着变。
- **用手指排列。** 按住磁贴可以移动，拉动边角可以调整大小。
- **断开时也不会误操作。** 连不上 Home Assistant 时仍然可以浏览，但控件会锁定，直到恢复连接。

它运行在 [Elecrow CrowPanel Advanced 9"](https://www.elecrow.com/crowpanel-advanced-9inch-esp32-p4-hmi-ai-display-1024x600-ips-touch-screen-wifi-6-support.html?idd=5) 上。在编辑器里按下播放，就能先在电脑上试用。

## 更流畅的屏幕

在 CrowPanel 这类屏幕上（ESP32-P4 的 MIPI-DSI）：

- **滚动的列表直接移动，不再重画。** 0.70 只对整个页面这样做，现在列表里的磁贴和行也可以了。
- **弹窗直接在当前页面上打开，** 不再重画下面的页面。

在所有设备上：

- **对象很多的页面打开更快。** 查找页面引用的对象，在家居面板的一个房间里要 185 毫秒。现在改为在排好序的列表里查找。

## 在 ESP32 上

- **为 ESP32-P4 的 Wi-Fi 留出所需的内存。** 以前屏幕繁忙时可能把内存用完，导致连接断开。
- **SD 卡出问题不再让开发板停摆。** 在用另一颗芯片提供 Wi-Fi 的 ESP32-P4 上，没有响应的卡可能让它不断重启。
- **程序更小。** 可以选择哪些文件优先体积，哪些保持速度。加上减少日志，家居面板从 3.6 MB 降到 3.1 MB。

## 更新之前

- **先把编辑器更新到 0.71.0，再从** **包管理器 → 更新** **一起更新各个包。**
- **如果你自己写了会移动块的渲染器：** 现在用 `MovedBlocks`（列表）代替 `MovedBlock`（单个）来回答。
- **这个版本在开发板中只在 CrowPanel 9" 上实际运行过。** 如果你的开发板有什么不对，请[告诉我们](https://github.com/dekiengine/deki-editor/issues)。

[更新日志](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [下载编辑器](/zh/editor/#download)
