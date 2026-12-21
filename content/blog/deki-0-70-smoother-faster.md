---
title: "Deki 0.70: smoother screens, faster builds, and a camera"
card: "Two open projects for the CrowPanel 9\", builds several times faster, and packages for cameras and QR codes."
slug: "deki-0-70-smoother-faster"
date: 2026-12-21T02:05:00+01:00
draft: false
author: "Jai"
summary: "Big screens scroll and slide more smoothly, clean builds are up to four times faster, the CrowPanel 9\" can use a camera, and deki-qr reads QR codes. With it come two open projects: a Home Assistant wall panel and a zen garden."
cover: "/img/news/home-panel-0-70.png"
coverAlt: "The home panel on the CrowPanel Advanced 9\": room cards for the living room, kitchen, entrance and garden, with a menu on the left and scene buttons below."
---

This release came out of making two real projects for a big screen, the
Elecrow CrowPanel Advanced 9" (1024x600). Whatever was slow or missing on the
way got fixed in Deki.

## Two projects you can build

Both are open source, and both run on the CrowPanel 9":

- **[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard):**
  a wall panel for your own Home Assistant. Lights, climate, blinds, locks and
  cameras, by room. You set it up and edit it on the panel, with a finger.
- **[Zen Garden](https://github.com/dekiengine/crowpanel-zen-garden):** drag a
  finger to rake the sand. It runs at 56 frames a second, as fast as the
  panel goes.

![The zen garden on the panel: raked sand curving round the stones](/img/news/zen-garden.png)

## Smoother screens

- **A page that slides is moved, not drawn again** (on panels like the
  CrowPanel's). Only the edge that comes into view is drawn.
- **What is hidden is not drawn.** A solid card, panel or button now covers what
  is behind it, so a list of cards scrolls at a fraction of the cost.
- **Long lists scroll without a hitch,** and no longer redraw the whole screen.
- **Small pictures and text stay sharp.** Pictures with a filter are averaged
  down to the size they show at, and so are fonts kept as outlines.
- **One layout for many screens.** A camera's new *Ortho Least Width* shows the
  whole layout smaller on a narrower screen, instead of cutting its sides.
- **Long text can scroll by itself:** set a Text's **Overflow** to Scroll.

## Faster builds

Deki now keeps what it compiled. A clean build of the same project, before and
now:

| | Before | Now |
| --- | --- | --- |
| Miyoo Mini | about 1 min | 15 s |
| Desktop | 71 s | 17 s |
| Web | 130 s | 54 s |

- **On the ESP32,** a build with nothing new no longer makes the program again,
  and the CrowPanel 9" is flashed in 34 seconds instead of 50.
- **Play mode** starts sooner after you edit your code.

## Camera and QR codes

- **[deki-camera](/packages/camera/)** gives a game the newest picture from a
  camera. The first one is Elecrow's camera module on the CrowPanel 9".
- **[deki-qr](/packages/qr/)** reads QR codes and makes them, on every platform.
  It understands a phone's Wi-Fi code, so a device can join a network with
  nobody typing the password.

## Also new

- **Paste into text boxes** with Ctrl+V (Cmd+V on a Mac), on a desktop and in the
  Play view.
- **Wi-Fi Power Saving,** in the project's ESP32 settings. Turn it off on a device
  that is always plugged in, and it stops dropping off the network. It is on by
  default, as before.
- **Looping tweens keep time** and no longer drift apart (deki-tween).

## Before you update

- **Update the editor to 0.70.0, then the packages** from **Package Manager →
  Updates**. Eight packages have a new version: update them together, since
  some need each other's.
- **Of the boards, we ran this release on the CrowPanel 9" only.** The firmware
  builds for every ESP32 board, but if something looks wrong on yours,
  [tell us](https://github.com/dekiengine/deki-editor/issues).

[Changelog](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [Download the editor](/editor/#download)
