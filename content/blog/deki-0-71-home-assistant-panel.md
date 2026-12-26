---
title: "Deki 0.71: smoother lists, instant popups, and a new Home Assistant panel"
card: "Lists and popups move instead of being drawn again, and the Home Assistant panel for the CrowPanel 9\" has a new ceramic look."
slug: "deki-0-71-home-assistant-panel"
date: 2026-12-27T00:30:00+01:00
draft: false
author: "Jai"
summary: "On big ESP32-P4 screens, lists scroll and popups open without drawing the page again. Wi-Fi holds up better, and the open Home Assistant panel for the Elecrow CrowPanel 9\" is redesigned."
cover: "/img/news/home-panel-0-71.png"
coverAlt: "The Home Assistant panel on the Elecrow CrowPanel Advanced 9\": ceramic tiles with a camera, the clock, music, a shopping list, scenes, a lamp and heating."
---

Deki 0.71 is about big touch screens: lists, popups and pages with a lot on
them. The Home Assistant panel for the Elecrow CrowPanel Advanced 9" (ESP32-P4)
is redesigned with it.

## The new Home Assistant panel

{{< youtube-short id="7cxdGIcXl3I" title="Home Assistant panel on the Elecrow CrowPanel Advanced 9\"" >}}

**[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard)** is
an open source wall panel for your own [Home Assistant](https://www.home-assistant.io).

- **A ceramic look.** Pick one colour for the tiles and one for the buttons,
  light or dark.
- **More than 30 kinds of devices:** lights, blinds, heating, locks, cameras,
  speakers, vacuums, shopping lists and more.
- **Home Assistant decides.** Add or rename something there and the panel
  follows.
- **Arrange it with a finger.** Hold a tile to move it, pull its corner to
  resize it.
- **No connection, no surprises.** When Home Assistant cannot be reached, you can
  still look around, and the controls lock until it is back.

It runs on the [Elecrow CrowPanel Advanced 9"](https://www.elecrow.com/crowpanel-advanced-9inch-esp32-p4-hmi-ai-display-1024x600-ips-touch-screen-wifi-6-support.html?idd=5).
Press Play in the editor to try it on your PC first.

## Smoother screens

On screens like the CrowPanel's (MIPI-DSI, on an ESP32-P4):

- **A list that scrolls is moved, not drawn again.** 0.70 did this for whole
  pages. Now it works for the tiles and rows of a list too.
- **A popup opens over the page as it is,** without drawing the page again.

And on every device:

- **Pages with many objects open sooner.** Finding the objects a page refers to
  took 185 ms for one room of the home panel. They are now looked up in a
  sorted list.

## On the ESP32

- **Wi-Fi on the ESP32-P4 has the memory it needs.** A busy screen could use it
  up, and the connection dropped.
- **A failing SD card no longer stops the board.** On an ESP32-P4 that has its Wi-Fi
  on a second chip, a card that did not answer could restart it over and over.
- **Smaller programs.** Choose which files are compiled for size and which stay
  fast. With that and fewer log lines, the home panel went from 3.6 MB to
  3.1 MB.

## Before you update

- **Update the editor to 0.71.0, then the packages** from **Package Manager →
  Updates**, all together.
- **If you wrote your own renderer** that moves blocks: it now answers
  `MovedBlocks` (a list) instead of `MovedBlock` (one).
- **Of the boards, we ran this release on the CrowPanel 9" only.** If something
  looks wrong on yours, [tell us](https://github.com/dekiengine/deki-editor/issues).

[Changelog](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [Download the editor](/editor/#download)
