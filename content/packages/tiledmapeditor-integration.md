---
title: "deki-tiledmapeditor-integration"
card: "Draw maps in Tiled and drop them in your project."
slug: "tiledmapeditor-integration"
category: "assets"
summary: "Tiled Map Editor integration. Drop a .tmj file in your project; the editor bakes it to a streamable binary tilemap."
repo: "https://github.com/dekiengine/deki-tiledmapeditor-integration"
depends:
  - deki-2d
  - deki-rendering
cover: "/img/packages/tiledmapeditor-integration.png"
---
Draw your maps in [Tiled](https://www.mapeditor.org), put the exported `.tmj` map and any `.tsj` tilesets in the project's `assets/` folder, and the editor bakes them into a binary format made to stream from an SD card on an ESP32 and to be read directly on the desktop.

From 0.40 maps come in as you drew them in Tiled: orthogonal, isometric, hexagonal and staggered maps, tile objects placed on the map, animated tiles, image and group layers, layer opacity, tint and parallax, and blend modes. A map that scrolls with the camera keeps a copy of its pixels, so a moving camera costs little even on a board.

Every component it adds, every exported property and its changelog are in
the [deki-tiledmapeditor-integration reference](https://dekiengine.github.io/deki-tiledmapeditor-integration/).
