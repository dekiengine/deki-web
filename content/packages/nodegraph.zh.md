---
title: "deki-nodegraph"
card: "可视化工具所依托的节点画布。"
slug: "nodegraph"
category: "gameplay"
summary: "节点图画布：编辑器窗口、撤销、域和节点注册，不对节点的含义做任何假定。"
repo: "https://github.com/dekiengine/deki-nodegraph"
cover: "/img/packages/nodegraph.png"
---
`deki-nodegraph` 是容器和画布，而不是一种图语言。它在运行时加载编译好的图资源，并承载用来编写图的编辑器窗口。它内部没有任何东西知道一个节点做什么。使用它的包声明自己的节点类型和自己的图域，由这个包负责绘制和运行它们。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-nodegraph 参考文档](https://dekiengine.github.io/deki-nodegraph/zh/) 中。
