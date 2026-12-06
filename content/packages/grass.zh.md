---
title: "deki-grass"
card: "相机周围的网格草，随风弯曲。"
slug: "grass"
category: "gameplay"
summary: "长在相机周围 Terrain 上的实心网格草，随风弯曲，在掌机的 GPU 上开销很低。"
repo: "https://github.com/dekiengine/deki-grass"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
cover: "/img/packages/grass.png"
---
每一片草叶都是实心的形状，而不是镂空的图片。有些 GPU 会跳过被实心表面挡住的部分，掌机的 GPU 就是这样，在这样的 GPU 上画一片草地，开销和同样大小的任何网格一样低。

在 Terrain 下添加一个带 **Mesh** 和 **Grass** 的子对象。选择草生长的地面 **Layer**，或者在 Terrain 上绘制 **Mask**，让草只长在画过的地方。其余的由 Radius、Spacing、Blades、Height、Width 和 Wind 设置。

CPU 只布置一次草丛，以相机为中心排成一圈圈：近处密而细，远处少而宽。每帧只有视野内的草丛送往 GPU，每个顶点 12 字节。每片草叶取它下方地面的颜色，并随 Sky 的风弯曲。靠近边缘时，草叶缩进地面，所以不会有草突然冒出或消失。雪会埋住草，雾和 Stylized 风格也作用于草。

在 Anbernic RG40XX H 上，35 m 范围的草每帧花费 CPU 约 1.8 ms。它只能用 GPU 绘制。

实验性，0.50 新增。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-grass 参考文档](https://dekiengine.github.io/deki-grass/zh/) 中。
