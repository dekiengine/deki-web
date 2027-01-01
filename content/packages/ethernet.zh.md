---
title: "deki-ethernet"
card: "给游戏用的有线网络。"
slug: "ethernet"
category: "bus"
summary: "有线网络：启动开发板以太网口的启动步骤，以及供游戏读取的网线状态、地址和速度。"
repo: "https://github.com/dekiengine/deki-ethernet"
status: "experimental"
cover: "/img/packages/ethernet.png"
---
给游戏用的有线网络。在开发板的启动场景里添加一个 **Ethernet** 组件，你的代码就能知道网线是否插好、设备拿到了什么地址、连接速度是多少。启动时不会等待网线，游戏运行中可以随时插拔。连上之后，[deki-http](/zh/packages/http/) 会直接走有线网络，不需要再做什么。

这个包是接口，驱动在 `deki-esp32-integration` 里，用于以太网芯片接在 RMII 上的 ESP32-P4 开发板。它已经在 [Olimex ESP32-P4-PC](/zh/packages/olimex-boards/) 的芯片上运行过，但还没有插着网线测试过。如果你试了，[欢迎告诉我结果](https://github.com/dekiengine/deki-editor/issues)。

还没有的：固定地址、初代 ESP32，以及 W5500 这类 SPI 芯片。

该包添加的所有组件、所有导出的属性及其更新日志，都在 [deki-ethernet 参考文档](https://dekiengine.github.io/deki-ethernet/zh/) 中。
