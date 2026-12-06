---
title: "deki-impostors"
card: "把远处的物体画成一张带光照的卡片。"
slug: "impostors"
category: "gameplay"
summary: "把远处的物体画成一张带光照的卡片，卡片从物体的网格烘焙而来，并附带 Impostor Baker 窗口。"
repo: "https://github.com/dekiengine/deki-impostors"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/impostors.png"
---
放在 Mesh 旁边的 **Impostor** 会在网格在屏幕上很小时，把它画成一张自己的图片：网格有成百上千个三角形，这里只有一张卡片。

编辑器从 Mesh 所画的任何东西烘焙这些图片，无论是模型还是用代码长出来的树，从四周和上方各个角度烘焙。网格改变时会自动重新烘焙。**Tools > 3D > Impostor Baker** 可以烘焙一个不在场景中的模型，并显示远处的物体从任意一侧看是什么样子。

每张图片都记录了表面的朝向，所以 GPU 照亮卡片的方式和照亮网格一样，卡片也会投下阴影。在 Anbernic RG40XX H 上，一片卡片和完整的树木在亮度上相差 1% 到 2% 以内。卡片在顶点着色器中转向视线，所以一批卡片每帧不花 CPU 任何开销，mipmap 让远处的卡片不闪烁。

`deki-placement` 用它绘制远处的树木和岩石。实验性，0.50 新增。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-impostors 参考文档](https://dekiengine.github.io/deki-impostors/zh/) 中。
