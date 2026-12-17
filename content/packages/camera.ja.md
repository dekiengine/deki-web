---
title: "deki-camera"
card: "カメラの最新の画像を、そのままゲームへ。"
slug: "camera"
category: "peripheral"
summary: "カメラのインターフェース。オン、オフ、そして最新の画像。ドライバーはボードのプラットフォームパッケージが提供します。"
repo: "https://github.com/dekiengine/deki-camera"
status: "0.70 で提供予定"
chip: "SC2336"
bus: "MIPI-CSI"
cover: "/img/packages/camera.png"
---
`deki-camera` は、カメラが撮った最新の画像をゲームに渡します。`Camera::GetCurrent()` はボードのカメラを返し、カメラのないデバイスでは何も返さないので、ゲームはカメラが必要な部分を隠せます。`Start()` でオンにし、`Take()` で最新の画像を受け取り、`Stop()` でオフにしてメモリを返します。

画像は、多くの画面が使う RGB565 形式です。`ToGrey()` はその明るさを取り出し、[deki-qr](/ja/packages/qr/) がそこからコードを読み取ります。

カメラが撮影するのは `Start()` から `Stop()` までの間だけです。このパッケージは画像を保存せず、どこにも送信しません。

ドライバーはボードのプラットフォームパッケージに含まれます。最初の対応は `deki-esp32-integration` の ESP32-P4 向けで、SC2336 センサーを 1024x600、毎秒 30 枚で使います。Elecrow のカメラモジュールを付けた [CrowPanel Advanced 9"](/ja/packages/elecrow-boards/) がその例です。

パッケージマネージャーには Deki 0.70 で加わります。ソースと README はすでに [GitHub](https://github.com/dekiengine/deki-camera) にあります。
