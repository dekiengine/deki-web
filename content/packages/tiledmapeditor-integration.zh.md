---
title: "deki-tiledmapeditor-integration"
card: "在 Tiled 里画地图，拖进项目就行。"
slug: "tiledmapeditor-integration"
category: "assets"
summary: "Tiled 地图编辑器集成。将 .tmj 文件放进项目，编辑器会将其烘焙为可流式读取的二进制瓦片地图。"
repo: "https://github.com/dekiengine/deki-tiledmapeditor-integration"
depends:
  - deki-2d
  - deki-rendering
cover: "/img/packages/tiledmapeditor-integration.png"
---
在 [Tiled](https://www.mapeditor.org) 里画地图，把导出的 `.tmj` 地图和 `.tsj` 图块集放进项目的 `assets/` 文件夹，编辑器就会把它们烘焙成二进制格式：在 ESP32 上可以从 SD 卡流式读取，在桌面上可以直接读取。

从 0.40 起，地图会照你在 Tiled 里画的样子导入：正交、等距、六边形和交错地图，放在地图上的图块对象，动画图块，图像层和组图层，图层的不透明度、着色和视差，以及混合模式。随相机滚动的地图会保留一份自己的像素副本，所以即使在开发板上，移动相机的开销也很小。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-tiledmapeditor-integration 参考文档](https://dekiengine.github.io/deki-tiledmapeditor-integration/zh/) 中。
