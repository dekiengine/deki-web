---
title: "Deki 0.50.1: a 3D world on a handheld, sound, and two new boards"
card: "Terrain, sky, trees and grass on the GPU, sound everywhere, and the PicoCalc and CrowPanel."
slug: "deki-0-50-1-3d-world"
date: 2026-12-06T14:35:00+01:00
brands: ["anbernic", "clockworkpi", "elecrow"]
draft: false
author: "Jai"
summary: "Seven new packages build a 3D world with mountains, water, sky, trees and grass, and it runs at 30 fps on the Anbernic RG40XX H. Games have sound now, and the ClockworkPi PicoCalc and the Elecrow CrowPanel 9\" are build targets."
cover: "/img/news/sky-camp-rg40xx.jpg"
coverAlt: "A camp by a lake on the Anbernic RG40XX H: a tent, flags and barrels on grass, pine forests and snowy mountains behind, at 30 fps."
---

This one is big: a 3D world that runs on a handheld, sound in every game,
two new boards and new tools to see where a frame's time goes.

## A 3D world on a handheld

Seven new packages build an outdoor world, all drawn on the GPU and
measured on the Anbernic RG40XX H. The camp in the cover runs at 30 frames
a second on it, mountains, lake, trees, grass and shadows included.

{{< shot src="/img/news/sky-lake-rg40xx.jpg" alt="A shelter of logs and striped cloth by the lake, with a rocky mountain wall and snowy peaks behind, on the RG40XX H" >}}On the RG40XX H, 640x480.{{< /shot >}}

- **deki-terrain:** ground from a heightmap with eight painted layers,
  brushes in the Scene view, water with reflections and shores, and the
  mountains' shadows.
- **deki-sky:** a sky with a time of day, clouds, sun, moon and stars, fog
  and weather, and a Stylized look for the whole scene.
- **deki-placement:** paint rocks, trees and props over the ground with a
  brush. They are drawn in batches with levels of detail, so a forest stays
  cheap.
- **deki-trees:** trees grown from a few numbers. Oak, Aspen, Tupelo and Fir
  come with it, or make your own.
- **deki-grass:** grass round the camera, every blade solid, that bends in
  the wind. On
  the RG40XX H it costs the CPU 1.8 ms a frame.
- **deki-impostors:** far trees and objects drawn as one lit card, baked in
  the Impostor Baker window.
- **deki-mali:** what each shader costs on an Arm Mali GPU, before you run
  it.

They are experimental: settings and file formats may still change.

**Each device gets its own settings.** A handheld can draw the ground a bit
coarser or show far models sooner than your computer, and the scene file
stays the same. A board package ships the settings its device can afford,
and Project Settings shows and edits them per device.

## Sound

**deki-audio** got a rewrite. Drop a `.wav`, `.ogg` or `.mp3` file in the
project and it becomes an Audio asset. The editor converts it for each
target as it builds: full quality on computers, smaller for a board's
speaker, and long music streams instead of filling memory.

- **Audio Player** plays it, with volume, pitch, loop and Play On Start.
  Spatial sound gets quieter the further it is from the **Audio Receiver**.
- **Many sounds at once,** mixed and resampled for the speaker.
- **It plays everywhere:** in the editor's Play view, on computers, on the
  RG40XX H, on Tactility devices at the device's own volume, and on boards
  with a MAX98357 amplifier like the T-Deck.
- **Deki's own MP3 decoder,** checked sample by sample against Windows'
  decoder.

## The RG40XX H draws on its GPU

The handheld's Mali-G31 now draws every frame through OpenGL ES 3: sprites,
text, 3D, lights and screen effects. If the GPU doesn't come up, the CPU
draws as before. Sound plays on the speaker and headphones, starts at the
launcher's volume and follows the volume buttons, with no pop when a game
starts or quits.

## Two new boards

[![ClockworkPi](/img/clockworkpi-logo.png)](https://www.clockworkpi.com/)

**The ClockworkPi PicoCalc**, Deki's first Raspberry Pi Pico device. Thanks
to [ClockworkPi](https://www.clockworkpi.com/) for sending it. The screen,
the keyboard, both backlights, the battery and the SD card work. Build makes
one `.uf2` and Flash puts it on the Pico over USB. Pocket Dungeon, a 3D
dungeon crawler, runs at 32 fps on the Pico it ships with. The Pico SDK build
behind it, `deki-raspberrypi-integration`, works for RP2040 and RP2350 boards.

[![Elecrow](/img/elecrow-logo.png)](https://www.elecrow.com/)

**The Elecrow CrowPanel Advanced 9"**, Deki's first ESP32-P4 board. Thanks
to [Elecrow](https://www.elecrow.com/) for sending it. A 1024x600 touch
screen, with the display, touch and Wi-Fi set up for you. Tiny Farm runs at
44 fps on it.

## See where the time goes

- **Frame Debugger:** a frame taken apart draw by draw, with each draw's GPU
  time. It works on the desktop and on a device: tick **Development Build**
  in the Build panel and it takes the device's frames over the link.
- **The Profiler's Timeline:** one frame laid out in time, the CPU on top
  and the GPU under it, with the engine's and packages' own steps named.
- **Shader cost:** a shader's Inspector says what it costs on the device's
  GPU.
- **`half` in shaders** is 16-bit math now, which Mali and other phone GPUs
  run twice as fast.

## More

- **Text at any size.** Fonts are drawn from their outlines on the device,
  so one font covers every size.
- **FPS Counter**, a component that shows the frame rate on screen.
- **E-ink previews:** the Scene and Play views can show your game in black
  and white, 4 or 16 greys, or black, white and red.
- **Tactility:** HTTP downloads, LoRa through Tactility's radio, and the
  game's sound at the device's volume.
- **The new Deki logo** in the editor.

## Before you update

- **Update the editor to 0.50.1, then every package** from the Package
  Manager. Most packages only work with this editor, so an older one keeps
  their previous version.
- **Updating a package adds what its new version needs.** On a T-Deck that
  brings deki-audio, for the speaker.
- **Shaders compile again** the first time a project opens.
- **deki-lovyangfx-integration is deprecated.** Use deki-display, which
  drives the same screens.

[Changelog](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [Download the editor](/editor/#download)
