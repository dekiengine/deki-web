---
title: "deki-rendering"
card: "The camera and renderer every Deki game draws with."
slug: "rendering"
category: "gameplay"
summary: "Core rendering pipeline: camera, render system, standard 2D renderer, QuadBlit, render passes, and sorting."
repo: "https://github.com/dekiengine/deki-rendering"
depends:
  - deki-editor (DLL)
cover: "/img/packages/rendering.png"
---
Every graphics package sits on this one. It has the camera, the render system that draws each frame, the standard 2D renderer, the one blit routine every sprite and glyph goes through (`QuadBlit`), and the sorting and clipping the other renderers share.

Every component it adds, every exported property and its changelog are in
the [deki-rendering reference](https://dekiengine.github.io/deki-rendering/).
