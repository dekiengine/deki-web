---
title: "Deki Engine"
card: "One engine and editor for small devices and the desktop."
category: "Engine"
summary: "One engine and its editor, for games, apps or anything else on small devices and the desktop. Free and open source."
lede: "Make games, apps or anything else for small devices. Lay out your scenes in the editor, write components in C++, press Run, and send it to your device."
download_label: "Download for {os}"
meta: "Version {version} · Free and open source, Apache 2.0"
all_downloads: "All downloads"
getting_started: "Getting started"
first_game: "Make your first game"
first_app: "Make your first app"
source: "Source code"
ai: "AI agents"
windows_note: "Unpack it anywhere and run `DekiEditor`. The compiler is inside, so there is nothing else to install. On Windows, if SmartScreen warns you, press **More info**, then **Run anyway**: the build is not code-signed yet."
shot_alt: "The Deki editor with a demo project open"
cta_title: "Start building"
aliases: ["editor"]
makes_title: "Games, apps, or anything else"
makes:
  - title: "Games"
    text: "Sprites, Tiled maps, physics, particles, state machines and 3D. This farm runs at 60 frames a second on a T-Deck."
    image: "/img/news/farm-tdeck.png"
    alt: "A farm game drawn by the engine"
  - title: "Apps and interfaces"
    text: "Buttons, lists, sliders and text in any font, with Wi-Fi, BLE, GPS and LoRa behind them: a dashboard, a badge, a tool."
    image: "/img/news/widgets-tdeck.png"
    alt: "A screen of buttons, a picker and text"
  - title: "Anything else"
    text: "Every part is a package, the renderer included. Leave it out and Deki is a small core for a service with no screen at all."
    image: "/img/engine/core-and-packages.png"
    alt: "The engine core with packages around it"
examples_title: "Made with Deki"
examples:
  - title: "Tiny Farm"
    text: "The game from the first guide. Plant turnips, carry them in a wobbly tower and sell them at the barn."
    image: "/img/news/farm-web.png"
    alt: "A girl on a farm next to a barn"
    url: "/play/farm/"
    link: "Play it"
  - title: "Timer"
    text: "The app from the second guide: a countdown with a dial, a slider and a button."
    image: "/img/news/first-app.png"
    alt: "A countdown timer with a dial, a slider and a Stop button"
    url: "docs:guide-first-app.html"
    link: "Read the guide"
  - title: "Widgets"
    text: "Buttons, pickers, dialogs, typing and a chart, each one a component you place in the scene."
    image: "/img/news/widgets-pickers.png"
    alt: "A screen with a stepper, a dropdown and a date picker"
    url: "blog/deki-0-22-widgets/"
    link: "Read the post"
  - title: "Physics"
    text: "Boxes stack, ropes swing and doors turn on hinges. It plays the same on every machine."
    image: "/img/news/physics.webp"
    alt: "Shapes falling onto a slope, a rope and a stack of boxes"
    url: "docs:guide-physics.html"
    link: "Read the guide"
features:
  - title: "What you see is what the device draws"
    text: "Place sprites, text, particles and tilemaps in the scene. Play mode uses the same renderer as the device, at its real screen size, so there are no surprises."
    image: "/img/editor-sceneview.png"
    alt: "The Scene View showing a menu"
  - title: "Your code gets an inspector for free"
    text: "Add `DEKI_EXPORT` to a field and it appears in the Inspector with the right control: a slider, a colour picker, an asset picker. There is nothing to register."
    image: "/img/editor-inspector.png"
    alt: "The Inspector showing a component's fields"
  - title: "Change code while it runs"
    text: "Save your code and come back to the editor. It rebuilds and reloads with your scene still running."
    image: "/img/news/live-tweak.png"
    alt: "A game running in the editor"
  - title: "One button to your device"
    text: "Pick your device and press Build & Flash. The Build panel compiles your app or game and sends it over."
    image: "/img/editor-build.png"
    alt: "The Build panel with a device chosen"
  - title: "One project, any screen"
    text: "Every device draws at its own resolution, and the camera decides how much of the world it shows."
    image: "/img/news/any-screen.png"
    alt: "The same game on four screen shapes"
  - title: "Fast on a small chip"
    text: "Everything is drawn in software, in the screen's own colour format. When most of the screen stays still, only what changed is drawn and sent."
    image: "/img/engine/frames.png"
    alt: "Three frames the engine rendered at 320 by 240"
---

## Where it runs

A platform is a package too, so one project builds for all of these.

| Platform | What it is |
| --- | --- |
| ESP32 | The whole family, built with ESP-IDF. The editor builds the firmware and flashes it. Run on hardware on the ESP32-S3 so far. |
| Tactility | Your project runs as an app inside the Tactility OS instead of as firmware. Experimental. |
| Miyoo Mini | A Linux handheld. The editor builds the game and installs it on the SD card. |
| Anbernic RG40XX H | A Linux handheld. The editor builds the game and installs it on the SD card or over Wi-Fi. |
| Windows, Linux, macOS | A window, input and files through SDL3. The editor runs here too. |
| Web | The same project built with Emscripten into a page that plays in a browser. |

Deki uses floating point, so a chip with a hardware FPU runs it best. It is 0.x, so the API still changes between releases.
