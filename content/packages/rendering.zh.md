---
title: "deki-rendering"
card: "每个 Deki 游戏都用的相机和渲染器。"
slug: "rendering"
category: "gameplay"
summary: "核心渲染管线：相机、渲染系统、标准 2D 渲染器、QuadBlit、渲染通道和排序。"
repo: "https://github.com/dekiengine/deki-rendering"
depends:
  - deki-editor (DLL)
cover: "/img/packages/rendering.png"
---
所有图形包都建立在这个包之上。它包含相机、绘制每一帧的渲染系统、标准 2D 渲染器、每个精灵和字形都要经过的那一个位块传输例程（`QuadBlit`），以及其他渲染器共用的排序和裁剪。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-rendering 参考文档](https://dekiengine.github.io/deki-rendering/zh/) 中。
