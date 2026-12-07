---
title: "60 fps on an ESP32-S3, in software"
card: "From 16 to 60 fps on an ESP32-S3, with no GPU."
slug: "esp32-s3-60fps"
date: 2026-10-12T09:30:00+02:00
brands: ["lilygo"]
author: "Jai"
summary: "A memcpy that was a function call per pixel, a frame that took 31 ms to send, and a second core sitting idle. How a 320 by 240 game went from 16 to 60 frames a second."
cover: "/img/engine/frames.png"
coverAlt: "Three frames the engine rendered at 320 by 240 in RGB565."
---

Deki draws everything in software: no GPU, just the CPU filling a framebuffer
and a bus carrying it to the panel. On an ESP32-S3 with PSRAM and a 320 by 240
SPI display, the demo first ran at 16 frames a second. Nothing on screen asks
for that: a background, some sprites, text and a few particles. Every scene
now runs at 60 to 63. This is what was in the way.

## Measure on the device

A desktop profile says little about a microcontroller, so the first change was
a way to ask the board itself. The firmware now answers a few requests over
its USB serial line: frames per second with the update, render and send time
of an average frame; render time per component type; and "open this scene",
so a script can go through every scene and measure it. (The editor uses the
same requests, see [screenshots and stats from the board](/blog/device-tools/).)
Every number below came from there.

## The compiler was building for a debugger

ESP-IDF builds at `-Og` by default, optimised for debugging. Per-pixel C++ is
exactly the code that leaves slowest, and Deki's device builds now use `-O2`.

## A function call per pixel

Pixels were read with `memcpy(&v, p, 2)`, the portable way to load two bytes
that may not be aligned, and in Deki's RGB565A8 format, three bytes a pixel,
every other pixel isn't. On x86 that is one instruction. The S3 could do it in
one as well, since its Xtensa core loads unaligned values in hardware, but
GCC's Xtensa backend assumes it can't. So the `memcpy` stayed a call to
`memcpy`, once for every pixel of every sprite. Reading the two bytes and
shifting them together made blitting six times faster. Now, on Xtensa, a
direct 16-bit read does the same in one instruction instead of four.

## Tinting without the arithmetic

A tinted sprite, a coloured UI panel for instance, went through the general
pipeline: unpack, multiply each channel, divide, blend, pack, per pixel. But an
RGB565 image only has 32 reds, 64 greens and 32 blues, so the tint is now
worked out once per draw as lookup tables, and an opaque pixel is three
lookups. A test checks that every pixel comes out the same as before.

Better still is not tinting at all. A 9-slice panel is already stretched into a
cached image, so the tint is now baked into that image as well, and redone
only when the tint changes. Screens built mostly of panels went from 55 to
about 62 fps.

## 31 ms to send a frame

A 320 by 240 frame is 150 KB. At the 40 MHz SPI clock the display started on,
sending it took 31 ms, nearly two whole frames at 60 fps. The panel takes
80 MHz, and that halved it.

That still left drawing and sending one after the other, with the S3's second
core idle. The transfer itself goes by DMA and costs the CPU next to nothing.
What doesn't is getting the frame ready for it: the panel wants its pixels
big-endian, the framebuffer holds them little-endian, so the CPU swaps every
pixel into small DMA buffers in internal RAM as they go out. Now the finished
frame is copied into one of two buffers in PSRAM, and the other core swaps and
sends it while the next one is drawn:

![Timeline: on one core each frame is drawn then sent; on two, core 0 draws while core 1 sends the frame before](/img/news/frame-timeline.png)

A board turns it on with one setting on its display. Drawing in the panel's
byte order in the first place would let the DMA send the frame as it is, with
no swap and no second core.

## Smaller wins, and one that wasn't

- **Cache lines.** Sprites live in PSRAM, and the S3's data cache handles
  them better with 64-byte lines. A bigger cache was faster still, but it
  costs internal RAM, and a sprite-heavy scene ran out and crashed.
- **Particles.** Each particle went through the general pipeline on its way
  into the emitter's image. A loop for that case took two fountains from 3.6 to
  2.4 ms a frame.
- **Dirty rectangles** did nothing: every scene has a full-screen background
  that changes, so the whole screen was always dirty. They stay for scenes that
  are mostly still.

## Where it ended

![Frames per second per demo scene: 16 on the first run; now every scene between 61.8 and 62.8, above the 60 fps line](/img/news/fps-chart.png)

The grey bars are the last measurement before the tint baking and the
particle loop, with the other fixes already in. The test board was a LilyGO T-Deck Plus, but nothing here is specific to it: any
S3 with PSRAM and an SPI panel driven through LovyanGFX gets the same paths.

## Corrected, 14 October

The first version of this post got two things wrong, and
[u/Plastic_Fig9225](https://www.reddit.com/user/Plastic_Fig9225/)
[set them straight on r/esp32](https://www.reddit.com/r/esp32/comments/1x3xbxf/comment/pfg2cj5/).
Thank you!

It said the S3's Xtensa core has no unaligned loads. It has them, in hardware:
ESP-IDF's configuration for the core says so (`XCHAL_UNALIGNED_LOAD_HW`), even
though its page on fatal errors reads as if any unaligned access faults, which
is where the mistake came from. Deki's text cache already relied on it,
writing 16-bit values to odd addresses in PSRAM. It is GCC that assumes they
fault. RGB565 pixels are now read and written with one 16-bit access on Xtensa,
and with `memcpy` everywhere else. The frame rate doesn't move, as every scene
already reaches its 60 fps target, but each pixel those blits touch takes fewer
instructions.

It also made the second core sound necessary for sending a frame. An SPI
transfer by DMA costs the CPU almost nothing; what the other core does is the
byte swap. The section above now says so.

They also asked whether the blitter switches on the pixel format for every
pixel. It doesn't: it picks a loop for each pair of formats once per draw.
