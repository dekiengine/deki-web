---
title: "deki-qr"
card: "Read QR codes with a camera, and make your own."
slug: "qr"
category: "data"
summary: "QR codes: reads them from a picture, such as a camera's, and makes them from text. Runs on every platform."
repo: "https://github.com/dekiengine/deki-qr"
status: "coming in 0.70"
cover: "/img/packages/qr.png"
---
`deki-qr` reads QR codes from a picture and makes them from text. It is all in the package, with no library behind it and no driver, so it runs on every platform.

`Read()` takes a grey picture, such as one from [deki-camera](/packages/camera/), and finds the code in it, also when it is turned, tilted or mirrored. `Make()` gives the smallest code that holds your text, for the game to draw as it likes. The code in the picture above was made with it: scan it and it opens this site.

`ParseWifi()` understands the code a phone shows to share its Wi-Fi, so a device with a camera can join a network with nobody typing a password.

It handles versions 1 to 40 and all four levels of error correction, with digits, capitals or bytes. Kanji mode and Micro QR are not supported.

It comes to the Package Manager with Deki 0.70. The source and its README are on
[GitHub](https://github.com/dekiengine/deki-qr) already.

QR Code is a registered trademark of DENSO WAVE INCORPORATED.
