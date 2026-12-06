---
title: "deki-input"
card: "触摸、按键和摇杆，送到需要的地方。"
slug: "input"
category: "gameplay"
summary: "输入分发和碰撞检测。将指针/触摸/按键事件分发给需要它们的组件，并读取模拟摇杆指向的方向。"
repo: "https://github.com/dekiengine/deki-input"
depends:
  - deki-rendering
cover: "/img/packages/input.png"
---
`deki-input` 接收平台上报的输入（鼠标、触摸、按键），交给需要它的组件。它还能判断一次按下是否落在某个对象上，按钮等控件就是靠这个知道自己被点中的。

它也驱动小型设备自带的控制部件。轨迹球可以作为指针，手感像 ThinkPad 的 TrackPoint：慢慢滚动时移动精确，快速拨动时可以横穿屏幕（`acceleration`），光标会滑行着停下（`glideMs`），而不是一格一格地跳。它的点击就是鼠标点击，因此为触摸构建的场景无需修改就能使用它。I2C 键盘像桌面键盘一样发送按键；如果键盘有背光（`hasBacklight`），游戏代码可以用 `SetBacklight()` 设置背光。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-input 参考文档](https://dekiengine.github.io/deki-input/zh/) 中。
