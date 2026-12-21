---
title: "Deki 0.70：更流畅的屏幕、更快的构建，还有摄像头"
card: "两个面向 CrowPanel 9\" 的开源项目，快了好几倍的构建，以及摄像头和二维码的包。"
slug: "deki-0-70-smoother-faster"
date: 2026-12-21T02:05:00+01:00
draft: false
author: "Jai"
summary: "大屏幕上的滚动和滑动更流畅，全新构建最多快约四倍，CrowPanel 9\" 可以使用摄像头，deki-qr 能读取二维码。同时公开两个开源项目：Home Assistant 墙面面板和一座枯山水庭院。"
cover: "/img/news/home-panel-0-70.png"
coverAlt: "在 CrowPanel Advanced 9\" 上运行的家居面板：客厅、厨房、门口和花园的卡片，左侧是菜单，下方是场景按钮。"
---

这次发布来自两个真实的大屏项目，运行在 Elecrow CrowPanel Advanced 9"（1024x600）上。制作过程中遇到的慢和缺，都在 Deki 里解决了。

## 两个可以自己构建的项目

两个都是开源的，都运行在 CrowPanel 9" 上：

- **[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard)：** 为你自己的 Home Assistant 准备的墙面面板。灯光、空调、窗帘、门锁和摄像头，按房间排列。设置和编辑都可以直接在面板上用手指完成。
- **[Zen Garden](https://github.com/dekiengine/crowpanel-zen-garden)：** 用手指在沙子上耙出纹路。每秒 56 帧，也就是这块屏幕的最高速度。

![面板上的枯山水庭院：沙纹绕着石头弯曲](/img/news/zen-garden.png)

## 更流畅的屏幕

- **滑动的页面直接移动，不再重画** （在 CrowPanel 这类屏幕上）。只绘制新出现的边缘。
- **被挡住的东西不画。** 纯色的卡片、面板或按钮现在会算作遮住了后面的内容，卡片列表滚动的开销小了很多。
- **长列表滚动不再卡顿，** 也不再重画整个屏幕。
- **小图片和文字保持清晰。** 带过滤的图片会按显示的大小平均缩小，轮廓字体也按显示的大小绘制。
- **一套布局适应多种屏幕。** 摄像机的新设置 *Ortho Least Width* 会在较窄的屏幕上把整个布局缩小显示，而不是裁掉两边。
- **长文本可以自动滚动：** 把文本的 **Overflow** 设为 Scroll。

## 更快的构建

Deki 现在会保留编译过的结果。同一个项目全新构建的时间：

| | 以前 | 0.70 |
| --- | --- | --- |
| Miyoo Mini | 约 1 分钟 | 15 秒 |
| 桌面 | 71 秒 | 17 秒 |
| 网页 | 130 秒 | 54 秒 |

- **在 ESP32 上，** 没有改动时不再重新生成程序；写入 CrowPanel 9" 从 50 秒降到 34 秒。
- **播放模式** 在修改代码后启动得更快。

## 摄像头和二维码

- **[deki-camera](/zh/packages/camera/)** 把摄像头的最新画面交给游戏。第一个支持的是 CrowPanel 9" 上的 Elecrow 摄像头模块。
- **[deki-qr](/zh/packages/qr/)** 可以在所有平台上读取和生成二维码。它能看懂手机分享 Wi-Fi 的二维码，设备不用输入密码就能连上网络。

## 其他新内容

- **可以往文本框里粘贴：** 在桌面和播放视图里按 Ctrl+V（Mac 上是 Cmd+V）。
- **Wi-Fi Power Saving** 设置，在项目的 ESP32 设置里。一直插着电源的设备可以把它关掉，就不会再掉线。默认和以前一样是开启的。
- **循环的补间动画不再走偏** （deki-tween）。

## 更新之前

- **先把编辑器更新到 0.70.0，再从** **包管理器 → 更新** **更新各个包。** 有 8 个包有新版本；有些包互相依赖，请一起更新。
- **这个版本在开发板中只在 CrowPanel 9" 上实际运行过。** 所有 ESP32 开发板的固件都能构建，但如果你的开发板有什么不对，请[告诉我们](https://github.com/dekiengine/deki-editor/issues)。

[更新日志](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [下载编辑器](/zh/editor/#download)
