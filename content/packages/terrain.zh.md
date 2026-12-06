---
title: "deki-terrain"
card: "在编辑器里做地面：高度、孔洞和绘制的图层。"
slug: "terrain"
category: "gameplay"
summary: "在编辑器里做地面：高度来自生成器或高度图，可以挖出通往洞穴的孔洞，最多绘制八个图层。地面由编辑器烘焙，游戏只需加载。"
repo: "https://github.com/dekiengine/deki-terrain"
status: "experimental"
depends:
  - deki-rendering
  - deki-2d
  - deki-3d
cover: "/img/packages/terrain.png"
---
给一个对象添加 **Mesh** 和 **Terrain**，然后按 **New terrain**。这会生成一个 `.terrain` 文件，里面有生成好的地面，图层按规则铺好。地面由 Mesh 绘制，所以它的着色、阴影和着色器和任何网格一样起作用。

高度来自生成器（被水流冲刷出的山脉和山谷），或者来自一张灰度高度图。16 位 PNG 保留全部 65,536 个高度级别，所以坡面保持平滑。**Wear Peaks** 会把针尖般的山峰和刀刃般的山脊磨平，因为真实的山没有这样的形状。

笔刷在 Scene 视图中使用：**Raise**、**Smooth**、**Flatten**、**Paint**、**Holes** 和 **Mask**，每一笔是一步撤销。地面上最多可以绘制八个图层，每层有自己的照片。**Paint By Rules** 按地势铺放图层：陡峭处是岩石，某条高度线以上是雪，岸边是沙。

编辑器连同细节层级一起烘焙地面，所以场景启动时什么都不用生成。它可以用 GPU 绘制，也可以用 deki-3d 的软件光栅器绘制。

Terrain 只绘制地面和水，不绘制上面的任何东西。草、岩石、树木和玩家属于其他组件，这些组件向 Terrain 查询某个位置有什么：`HeightAt`、`NormalAt`、`ColourAt`、那里的图层，或者一张绘制的遮罩，比如“这里长草”。`deki-grass` 和 `deki-placement` 就是这样工作的。

智能体可以在命令行中用 `terrain_create`、`terrain_mask` 和 `terrain_at` 创建和绘制地形。

实验性，0.50 新增：文件格式可能会变。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-terrain 参考文档](https://dekiengine.github.io/deki-terrain/zh/) 中。
