---
title: "deki-qr"
card: "用摄像头读取二维码，也能自己生成。"
slug: "qr"
category: "data"
summary: "QR 码：从摄像头等来源的画面中读取，并由文本生成。可在所有平台上运行。"
repo: "https://github.com/dekiengine/deki-qr"
status: "将随 0.70 推出"
cover: "/img/packages/qr.png"
---
`deki-qr` 从画面中读取 QR 码，也能由文本生成 QR 码。全部实现都在这个包里，不依赖外部库，也没有驱动，因此可以在所有平台上运行。

`Read()` 接收一张灰度画面，例如来自 [deki-camera](/zh/packages/camera/) 的画面，并找出其中的码，即使它被旋转、倾斜或镜像。`Make()` 返回能容纳文本的最小的码，由游戏自行绘制。上图中的码就是用它生成的，扫描后会打开本站。

`ParseWifi()` 能理解手机分享 Wi-Fi 时显示的码，因此带摄像头的设备无需输入密码就能加入网络。

支持版本 1 到 40 和全部四个纠错等级，内容可以是数字、大写字母或字节。不支持汉字模式和 Micro QR。

它将随 Deki 0.70 进入包管理器。源码及其 README 已经在 [GitHub](https://github.com/dekiengine/deki-qr) 上。

QR Code 是 DENSO WAVE INCORPORATED 的注册商标。
