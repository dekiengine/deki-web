---
title: "Deki 0.60: easier to start, clearer when something goes wrong"
card: "A Setup screen, build errors in plain words, Problem Reports, and the Deki Store."
slug: "deki-0-60-setup"
date: 2026-12-14T00:05:00+01:00
draft: false
author: "Jai"
summary: "Deki now sets itself up the first time it opens and explains a failed build in plain words, in four languages. A Problem Report is one zip that is safe to send, the Package Manager is easier to use, games join WiFi without waiting, and the Deki Store is on the website."
cover: "/img/news/setup-deki-0-60.jpg"
coverAlt: "The Set up Deki screen: Deki's compiler and CMake installed, Git missing, with the buttons Install Git, Copy the command and Download page."
---

This release is about your first hour with Deki: getting it running, and
knowing what to do when a build fails.

## Set up Deki

The first time it opens, Deki shows **Set up Deki**: what this computer
still needs. Deki's compiler and CMake come with the download. What is left
is Git, which downloads the packages a project uses.

- **Windows:** **Install Git** starts Windows' own installer.
- **macOS:** it starts Apple's Command Line Tools installer, which brings Git.
- **Linux:** copy the command it shows into a terminal.

The screen notices by itself when the install is done and moves on to your
projects, without a restart.

Desktop and web builds now work from a folder named in any language, Greek,
Japanese or Chinese included, and from inside a folder called `tests`. A
board whose tools cannot build from your project's folder says so before it
starts. And if Deki runs from a place it cannot build from, like straight
from inside the ZIP, the first screen says so before you open a project.

## When a build fails

- **It says what happened and what to do,** above the compiler's own lines:
  a full disk, no internet, a file another program holds, a folder name the
  build tools cannot read, a path too long.
- **On a board too:** the game is too big for the board, its port is held by
  another program, the board did not answer, or an error in your code, by
  file and line.
- **In your language:** English, Japanese, Korean or Chinese, as the editor
  is set.

## Save a Problem Report

**Help → Save a Problem Report...** saves one zip on your Desktop to send
with a problem: the editor's logs, the system, the build tools it found and
the project's package lists. None of your assets or code go in. Your names,
folders, passwords, keys, email addresses and WiFi networks are replaced by
placeholders before it is saved.

## In the editor

- **The Package Manager** shows what the selected package is for and where
  it stands, with one large **Install**, **Update** or **Uninstall** button.
  Tabs filter **All**, **Installed** and **Updates**.
- **The Scene View moves smoothly on a big scene:** a pan now draws only the
  edges that come into view.
- **Dropdowns show where they stand:** the current choice is tinted and
  ticked.
- **The crash window looks like the editor.**

## On the boards

- **WiFi without waiting** (deki-wifi): a game asks to join or to search and
  keeps drawing meanwhile. It can also set the clock from the internet and
  remember the network.
- **Elecrow CrowPanel Advanced 9":** the speaker and the SD card work, and
  WiFi no longer restarts the board when it starts.
- **AMOLED screens dim** (deki-display).
- **The on-screen keyboard** has a second symbols page, so any WiFi password
  can be typed.
- **The Frame Debugger works over a board's serial port,** and the Render
  Profiler can measure only the slow frames.

## The Deki Store

The website has a [store](/store/) now: apps and games made with Deki, each
with the devices it runs on. Every app is reviewed before it is published,
and apps of low quality are left out. No apps are published yet; developers
can [send theirs](/store/developer/).

## 0.60.1

Out on 18 December, with two fixes:

- **The LilyGO boards build again.** With 0.60.0 the T-Deck, T-Deck Plus and
  T-Display S3 AMOLED stopped with an error about
  `CONFIG_ESP_CONSOLE_UART_BAUDRATE`. deki-esp32-integration 0.60.1 fixes it.
- **Typing in a text box on a desktop gives the letters you type:** Shift,
  accented letters, and Japanese, Chinese or Korean through an input method.

Builds for the boards were only checked at night. Now every change to the
ESP32 or board packages builds firmware for real boards, and a release does
not go out until every board builds.

## Before you update

- **Update the editor to 0.60.1, then the packages** from **Package Manager →
  Updates**. 43 packages have a new version.
- **Deki needs Git now.** The Setup screen helps you install it.
- **Pixel Snap is on the camera,** no longer on each object. A scene that had
  it off on some objects now follows its camera: turn the camera's off to
  keep them moving smoothly.

[Changelog](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [Download the editor](/editor/#download)
