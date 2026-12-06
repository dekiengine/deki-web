---
title: "deki-i2c"
card: "一条 I²C 总线，所有传感器共用。"
slug: "i2c"
category: "bus"
summary: "I²C 总线支持。在开发板上配置一次总线，外设包（RTC、IMU、触摸）共用它。"
repo: "https://github.com/dekiengine/deki-i2c"
bus: "I²C"
cover: "/img/packages/i2c.png"
---
在启动场景里放一个 `I2CBusComponent`，设置总线的引脚、频率和上拉。总线只启动一次，上面的所有外设（时钟、运动传感器、触摸面板）共用它。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-i2c 参考文档](https://dekiengine.github.io/deki-i2c/zh/) 中。
