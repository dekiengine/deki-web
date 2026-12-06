---
title: "deki-trees"
card: "用几个数字长出来的树，不需要模型文件。"
slug: "trees"
category: "gameplay"
summary: "场景加载时用几个数字长出来的树，不需要模型文件：橡树、山杨、紫树、冷杉，或者你自己的树。"
repo: "https://github.com/dekiengine/deki-trees"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/trees.png"
---
给一个对象添加 **Mesh** 和 **Tree**，然后选一个 **Preset**：Oak、Aspen、Tupelo 或 Fir。**Seed** 给出同一种类的另一棵树，**Custom** 显示树背后的每一个数字。树在场景加载时长出来，任何数字改变时会重新生长，所以没有需要随游戏发布的模型文件。

树干和枝条按 Weber and Penn 的模型（SIGGRAPH 1995）生长，Arbaro 和 Blender's Sapling 用的也是这个模型，所以那些工具里的树可以把数字照样输进来。

树叶用游戏里做柔和枝叶的常见方法制作。阔叶树的树冠是几团实心体，表面贴着树叶卡片，所以轮廓是树叶的形状，而内部没有镂空像素的开销。冷杉是在实心外壳上覆盖枝叶。整个树冠作为一个圆形物体接受光照。

树在屏幕上越小，画的东西就越少，无需任何设置：树叶换成更少、更大的叶片，细枝不再绘制。近看时一棵树大约有 2,700 到 3,300 个三角形。**Detail** 在小型开发板上保留更少的树叶卡片。再远一些，`deki-impostors` 把它画成一张卡片。

它可以用 GPU 绘制，也可以用 deki-3d 的软件光栅器绘制。实验性，0.50 新增。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-trees 参考文档](https://dekiengine.github.io/deki-trees/zh/) 中。
