---
title: "deki-placement"
card: "用笔刷在地面上摆放岩石、树木和道具。"
slug: "placement"
category: "gameplay"
summary: "用笔刷在 Terrain 上摆放模型，分批绘制并带细节层级，远处的模型用替身（impostor）绘制，模型底部与地面融合。"
repo: "https://github.com/dekiengine/deki-placement"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
  - deki-impostors
cover: "/img/packages/placement.png"
---
选中 Terrain，在它的笔刷中选择 **Place**。**New Placement** 生成一个 `.placement` 文件，**Add Model** 添加一种物体：项目中的任何模型都可以。在地面上拖动，笔刷会在它的圆圈内摆放这种物体，彼此之间不会比 Spacing 更近。按住 Shift 则移除。每一笔是一步撤销。

每种物体都有尺寸范围、随机旋转、随坡度倾斜的程度（树笔直站立，岩石贴着坡面）以及沉入地面的深度。

物体按地面方块分批绘制，带细节层级，远处的物体通过 `deki-impostors` 各画成一张卡片。正因如此，摆满物体的山坡在掌机上开销依然很低。

**Blend** 去掉模型与地面相接处的硬边：模型的底部画成它所站立的地面，向上渐渐淡出，交接的折角处有一层柔和的阴影。岩石就像坐在它所在的草地或沙地里。**Ground Blend** 组件对手动放置的模型做同样的事，比如小屋或水井。

实验性，0.50 新增：文件格式可能会变。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-placement 参考文档](https://dekiengine.github.io/deki-placement/zh/) 中。
