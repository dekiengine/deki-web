---
title: "deki-mali"
card: "每个着色器在 Arm Mali GPU 上的开销。"
slug: "mali"
category: "other"
summary: "面向 Arm Mali GPU 游戏的工具：每个着色器的开销，来自 Arm 的 Mali Offline Compiler；GPU 每一帧做了什么，来自设备上 GPU 自己的计数器。"
repo: "https://github.com/dekiengine/deki-mali"
status: "experimental"
depends:
  - deki-rendering
cover: "/img/packages/mali.png"
---
打开 **Tools > Rendering > Shader Cost** 并选择一个 `.shader`。它会针对你的开发板所指定的 Mali GPU，显示每个像素和每个顶点花费的周期数、一个线程使用的寄存器数、是否溢出到内存，以及有多少运算以半精度执行。把鼠标悬停在某一行上，可以看到是什么限制了它。

这些数字来自 `malioc`，即 Arm 的 Mali Offline Compiler，它是 Arm Performance Studio 的一部分。它可以从 Arm 免费获取，但 Arm 的许可证不允许 Deki 随附它，所以请自行安装。Deki 会在 PATH 中或 Arm 安装程序放置它的位置找到它。

在设备上，`device_timing` 测量时，开发版构建会读取 GPU 自己的计数器：繁忙周期、过度绘制、被深度测试丢弃的像素、保留和剔除的三角形，以及每帧读写的内存量。场景里不需要添加任何东西，它直接读取驱动，不使用任何 Arm 库。目前它支持 Anbernic RG40XX H 中的 Mali-G31。

智能体可以通过 `shader_cost` 和 `device_timing` 以 JSON 形式获取同样的数据。

实验性，0.50 新增。所有工具及其更新日志，都在 [deki-mali 参考文档](https://dekiengine.github.io/deki-mali/zh/) 中。
