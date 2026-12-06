---
title: "deki-spi"
card: "一条 SPI 总线，屏幕、SD 卡和无线电共用。"
slug: "spi"
category: "bus"
summary: "SPI 总线及其设备。一个启动步骤只启动一次总线，显示屏、SD 卡和无线模块共用它。"
repo: "https://github.com/dekiengine/deki-spi"
bus: "SPI"
cover: "/img/packages/spi.png"
---
用总线及其上的设备实现 `IDekiSPI`。`SPIBusComponent` 是一个启动步骤，根据引脚启动一条总线，之后总线上的每个设备都用自己的片选、时钟和模式共用这条总线。设备可以用比写入更慢的时钟读取，也可以使用在一根引脚上双向传输数据的三线总线。后端由平台包提供；在 ESP32 上是 `deki-esp32-integration`。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-spi 参考文档](https://dekiengine.github.io/deki-spi/zh/) 中。
