---
title: "deki-sky"
card: "天空和一天中的时间：太阳、月亮、星星、云和天气。"
slug: "sky"
category: "gameplay"
summary: "按空气散射阳光的方式算出的天空，加上一个 Time of Day，它移动太阳并相应地照亮场景：太阳、月亮、星星、云、雾和天气，还有 Stylized 风格。"
repo: "https://github.com/dekiengine/deki-sky"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/sky.png"
---
添加一个带 **Mesh** 和 **Sky** 的对象，再添加一个 **Time of Day**，配上一个太阳 Light 和一个环境 Light。设置 **Hour** 并按 Play：时钟就开始走。

天空按空气和雾霭散射阳光的方式算出，所以正午是蓝色，日落时是橙色和粉色，月光下是深蓝色。太阳越低，光越弱、越暖，环境光则取天空的颜色。日落后，同一个 Light 变成月亮，所以夜里依然有阴影。

一天的长度、一年中的日期和纬度会像在地球上一样移动太阳。月亮可以一直是满月，也可以按真实的月相变化，每天大约晚 50 分钟升起。新月前后夜晚很暗，星星很亮。

云会挡住太阳，让光线变灰：阴天光线柔和，暴风雨时暗得多，闪电会一下下照亮场景。雾和天气也一起提供，Stylized 风格为整个场景调色。

**Night Glow** 让一个网格只在黑暗中显示，黄昏时渐渐出现：灯下的一圈光、亮着灯的窗户、萤火虫。

它在 Anbernic RG40XX H 上以每秒 30 帧运行。实验性，0.50 新增。该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-sky 参考文档](https://dekiengine.github.io/deki-sky/zh/) 中。
