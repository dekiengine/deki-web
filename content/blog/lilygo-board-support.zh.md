---
title: "T-Deck Plus 和 T-Display S3，开箱即用"
card: "选开发板，点 Build，开玩。"
slug: "lilygo-board-support"
date: 2026-09-11
brands: ["lilygo"]
author: "Jai"
summary: "两块 LilyGO 开发板的支持正在加入：打开项目，选择开发板，构建。不需要自己做移植调试。"
cover: "/img/news/lilygo-boards.png"
coverAlt: "一块 LilyGO T-Deck Plus 和一块 T-Display S3 AMOLED 并排摆放。"
---

Deki 的下一轮开发板支持直接面向两块 LilyGO 开发板：**T-Display S3**（ESP32-S3）和 **T-Deck Plus**。

开箱即用是字面意思。现在要让引擎跑在一块新开发板上，你得自己把显示驱动接到正确的引脚，弄清楚需要哪些集成包，并在看到第一帧画面之前把屏幕格式设置对。对这两块开发板来说，这些工作在一个包里一次做好并发布出来，所以流程就是：打开项目，选择开发板，构建，运行。

在这之上的一切本来就与开发板无关。场景、组件和导出的字段并不知道自己运行在什么上面，而引擎定义的 provider 接口意味着外设也只是一个普通的组件。开发板支持是最后一块还需要你自己写的部分。

[LilyGO](https://lilygo.cc/) 一直在支持这项工作，所以这两块开发板排在最前面。感谢他们。

两块都还没有完成，这也不是发布说明。等它们完成时，会和其他一切一样，作为包出现在[包目录](/zh/packages/)里，仓库位于 [github.com/orgs/dekiengine](https://github.com/orgs/dekiengine/repositories)。
