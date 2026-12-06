---
title: "deki-input"
card: "Touch, keys and sticks, sent where they are needed."
slug: "input"
category: "gameplay"
summary: "Input dispatch and collision detection. Routes pointer / touch / key events to interested components, and reads where analog sticks point."
repo: "https://github.com/dekiengine/deki-input"
depends:
  - deki-rendering
cover: "/img/packages/input.png"
---
`deki-input` takes what the platform reports (mouse, touch, keys) and hands it to the components that asked for it. It also tells whether a press landed on an object, which is how buttons and other widgets know they were hit.

It also drives small devices' own controls. A trackball can be a pointer that
behaves like a ThinkPad TrackPoint: rolled slowly it moves precisely, spun
fast it crosses the screen (`acceleration`), and the cursor glides to a stop
(`glideMs`) instead of jumping in steps. Its click is a mouse click, so a scene built for
touch works with it unchanged. An I2C keyboard sends keys like a desktop one,
and where the keyboard has a backlight (`hasBacklight`), game code sets it with
`SetBacklight()`.

Every component it adds, every exported property and its changelog are in
the [deki-input reference](https://dekiengine.github.io/deki-input/).
