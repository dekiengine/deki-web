---
title: "deki-lovyangfx-integration"
card: "通过 LovyanGFX 驱动屏幕和触摸。"
slug: "lovyangfx-integration"
category: "platform"
summary: "通过 LovyanGFX 1.2.29 实现嵌入式显示和触摸。驱动常见的 SPI/并口 TFT 屏和 FT6336U 电容触摸面板。"
repo: "https://github.com/dekiengine/deki-lovyangfx-integration"
depends:
  - deki-i2c
  - LovyanGFX 1.2.29 (external, FreeBSD)
cover: "/img/packages/lovyangfx-integration.png"
deprecated: true
replacedBy: "deki-display"
---
**已弃用：请改用 [deki-display](/zh/packages/display/)。** 此包在 0.50 之后不再发布。常见的屏幕和触摸控制器由 deki-display 自己驱动，画面无撕裂，也不需要外部库；它还不认识的屏幕会加到 deki-display 中。迁移方法见此包的 README。

通过 LovyanGFX（1.2.29，FreeBSD 许可证）为嵌入式开发板提供显示和触摸，它覆盖了 ESP32 开发板上常见的大多数小型 SPI 和 8 位并口屏幕。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-lovyangfx-integration 参考文档](https://dekiengine.github.io/deki-lovyangfx-integration/zh/) 中。
