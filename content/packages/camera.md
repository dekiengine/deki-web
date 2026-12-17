---
title: "deki-camera"
card: "The newest picture from a camera, ready for your game."
slug: "camera"
category: "peripheral"
summary: "Camera interface: on, off and the newest picture. The board's platform package brings the driver."
repo: "https://github.com/dekiengine/deki-camera"
status: "coming in 0.70"
chip: "SC2336"
bus: "MIPI-CSI"
cover: "/img/packages/camera.png"
---
`deki-camera` gives a game the newest picture a camera took. `Camera::GetCurrent()` finds the board's camera, or nothing on a device without one, so a game can hide what needs it. `Start()` turns it on, `Take()` gives the newest picture, and `Stop()` turns it off and gives its memory back.

Pictures are RGB565, the format most screens use. `ToGrey()` gives their brightness, which [deki-qr](/packages/qr/) reads codes from.

The camera takes pictures only between `Start()` and `Stop()`, and the package keeps none and sends none anywhere.

The driver comes from the board's platform package. The first is for the ESP32-P4, in `deki-esp32-integration`: the SC2336 sensor at 1024x600 and 30 pictures a second, as on the [CrowPanel Advanced 9"](/packages/elecrow-boards/) with Elecrow's camera module.

It comes to the Package Manager with Deki 0.70. The source and its README are on
[GitHub](https://github.com/dekiengine/deki-camera) already.
