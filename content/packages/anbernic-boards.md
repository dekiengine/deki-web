---
title: "deki-anbernic-boards"
card: "Build and install games on the Anbernic RG40XX H."
slug: "anbernic-boards"
category: "platform"
chip: "ARM Cortex-A53"
summary: "The Anbernic RG40XX H as a build target. Pick it in the Build panel: Build makes an app for the handheld's stock firmware, and Install puts it on the SD card or sends it over Wi-Fi, where it shows in the Apps list."
repo: "https://github.com/dekiengine/deki-anbernic-boards"
depends:
  - deki-input
  - deki-rendering
cover: "/img/packages/anbernic-boards.png"
faq:
  - q: "Can I make a game for the Anbernic RG40XX H?"
    a: "Yes. Deki's editor builds a game for the RG40XX H's stock firmware and installs it on the SD card or over Wi-Fi, where it shows in the Apps list. The game is a Linux program built with Arm's cross compiler, which the editor downloads itself. The package is in the Package Manager from Deki 0.40."
  - q: "How fast is it?"
    a: "The first-game guide's farm, a four-layer isometric map drawn at twice its size on the 640x480 screen, runs at the panel's 60 frames a second."
  - q: "What does not work yet?"
    a: "The battery, the brightness, rumble and HDMI out. Sound works from Deki 0.50. The toolchain is pinned for Windows so far."
---
A handheld is a package too. The Anbernic RG40XX H runs Linux on an Allwinner H700, four ARM Cortex-A53 cores, with a 640x480 screen, buttons and two sticks, and the game is a Linux program built for it with Arm's cross compiler, which the editor downloads and checks itself. The RG40XX H was provided by Anbernic.

| Target | Handheld | Screen | Input |
| --- | --- | --- | --- |
| `anbernic_rg40xx_h` | Anbernic RG40XX H, stock firmware | 640x480 in 32-bit colour, the panel's own size | The buttons, the d-pad and the left stick as keys, and both sticks as sticks, through `deki-input` |

The game draws at the panel's own 640x480 and is handed to a thread of its own that shows each frame in step with the panel's refresh, without a copy. Pixel art drawn at twice its size moves a screen pixel at a time with the camera's Pixel Perfect on.

**Install** copies the app to a card in a card reader, or over Wi-Fi to the handheld with the card still inside: give the platform the handheld's address, and the editor logs in with your SSH key. Either way each file is checked before it replaces the old app, the script that starts it goes last, and an app the editor did not install is left alone.

From 0.50 the GPU draws the game: the handheld's Mali-G31 builds each frame through OpenGL ES 3, sprites, text, 3D meshes, lights and screen effects alike, and the CPU takes over if the GPU does not come up. Sound from `deki-audio` plays on the speaker and headphones, starts at the launcher's volume and follows the volume buttons.

It is in the Package Manager from Deki 0.40. The toolchain is pinned for Windows so far, and the battery and the brightness are next. Details are in the [README](https://github.com/dekiengine/deki-anbernic-boards#readme).
