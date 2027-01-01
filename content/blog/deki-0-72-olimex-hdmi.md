---
title: "Deki 0.72: HDMI, a keyboard and a mouse on the Olimex ESP32-P4-PC"
card: "Deki runs on a small computer now: a monitor over HDMI, a USB keyboard and mouse, and a board that shows you its own wires."
slug: "deki-0-72-olimex-hdmi"
date: 2027-01-01T03:20:00+01:00
draft: false
author: "Jai"
summary: "The Olimex ESP32-P4-PC is a build target, with its picture over HDMI, USB keyboards and mice, sound and Ethernet. Every picture format draws fast on 24-bit screens, and the mouse wheel scrolls lists."
cover: "/img/news/olimex-explorer.png"
coverAlt: "A map of the Olimex ESP32-P4-PC on a dark screen: the ESP32-P4 in the middle with its wires lit in blue, orange and green, and a panel listing what it is joined to."
---

Until now Deki ran on boards with a screen of their own. This one is different:
you plug in a monitor, a keyboard and a mouse, like a PC. The [Olimex ESP32-P4-PC](https://www.olimex.com/Products/IoT/ESP32-P4/ESP32-P4-PC/open-source-hardware)
is an open hardware board with an ESP32-P4, and it is a build target from this
release.

## A board that explains itself

The picture above is from a program that runs on the board and draws the board
itself on your monitor. I made it from Olimex's own design files, which are
open. (This one was saved from the same program on a PC.)

- **Slide and zoom** over the whole board with the mouse.
- **Click a part** and its real wires light up, spreading out from it, with its
  ground in green.
- **Look at the copper,** one layer at a time.

It slides at 60 frames a second in 1280x720 and 24-bit colour. Lighting all of
the processor's wires takes under a second, at about 38. The whole
project is [on GitHub](https://github.com/dekiengine/olimex-board-explorer).

{{< shot src="/img/news/olimex-copper.png" alt="The four copper layers of the ESP32-P4-PC in red and blue, with buttons to turn each one on or off" >}}The board's copper, from [Olimex's design files](https://github.com/OLIMEX/ESP32-P4-PC) (CERN-OHL-S).{{< /shot >}}

## What works on it

Install **deki-olimex-boards** and pick the board in the Build panel.

- **HDMI** at 1280x720 or 800x600, in 24-bit colour.
- **USB keyboards and mice,** in any of the four ports. Choose one of 23 keyboard
  layouts, accents included.
- **Ethernet,** with the new **deki-ethernet** package. It shares a pin with the
  BOOT button, so it is one or the other.
- **The headphone jack and the microSD slot.**

Three of these I have not tried fully: Ethernet with a cable in, a real
microSD card, and listening on headphones. If you do,
[tell me how it went](https://github.com/dekiengine/deki-editor/issues).

**One known problem.** My board is a Rev C, and when both cores draw without a
pause it sometimes freezes. Deki restarts it by itself after 10 seconds. I do
not know the cause yet, and have not tried a Rev D.

## For every board

- **Every picture draws fast on every screen.** Only 16-bit screens had the
  fast code for most pictures. Now 24-bit and 32-bit ones have it too, and
  gradients on them have no steps.
- **Pictures of 256 colours** take a third of the memory of 24-bit ones.
- **The mouse wheel scrolls** lists and dropdowns. Right and middle click are
  events of their own, in the editor's Play view too.
- **State machines** have four new actions: Key, Touching, Move and Next Frame.
  Set Property can write a variable into a text, like "Score: 3".
- **Sounds and animations used only inside a graph** now reach the device.
  They were left out of the build.
- **Tactility apps that write decimal numbers build again.**

## Before you update

- **Update the editor to 0.72.0, then the packages** from **Package Manager →
  Updates**, all together.
- **On a desktop, only the left button clicks now.** A right click used to press
  the button under it.
- **deki-fsm needs deki-rendering and deki-input** from this release.
- **Of the boards, I ran this release on the ESP32-P4-PC only.** If something
  looks wrong on yours, [tell me](https://github.com/dekiengine/deki-editor/issues).

[Changelog](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [Download the editor](/editor/#download)
