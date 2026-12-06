---
title: "deki-terrain"
card: "Ground made in the editor: heights, holes and painted layers."
slug: "terrain"
category: "gameplay"
summary: "Ground made in the editor: heights from a generator or a heightmap, holes into caves, and up to eight painted layers. The editor bakes it, so a game only loads it."
repo: "https://github.com/dekiengine/deki-terrain"
status: "experimental"
depends:
  - deki-rendering
  - deki-2d
  - deki-3d
cover: "/img/packages/terrain.png"
---
Add a **Mesh** and a **Terrain** to an object and press **New terrain**. That makes a `.terrain` file with generated ground and its layers laid by rules. The Mesh draws it, so its shading, shadows and shader apply as on any mesh.

The heights come from a generator (mountains and valleys worn by water) or from a greyscale heightmap. A 16-bit PNG keeps its 65,536 levels, so slopes stay smooth. **Wear Peaks** wears needle peaks and knife ridges down, as real mountains have none.

The brushes work in the Scene view: **Raise**, **Smooth**, **Flatten**, **Paint**, **Holes** and **Mask**, each stroke one step of Undo. Up to eight layers are painted over the ground, each with its photo. **Paint By Rules** lays them by the lie of the land: rock where it is steep, snow above a line, sand by the shore.

The editor bakes the ground with its levels of detail, so nothing is made when a scene starts. It draws on a GPU or with deki-3d's software rasteriser.

The terrain draws ground and water and nothing on them. Grass, rocks, trees and players belong to other components, which ask the Terrain what lies at a place: `HeightAt`, `NormalAt`, `ColourAt`, the layers there, or a painted mask such as "grass grows here". `deki-grass` and `deki-placement` work that way.

Agents can make and paint terrains from the command line with `terrain_create`, `terrain_mask` and `terrain_at`.

Experimental, new in 0.50: the file formats may change. Every component, property and the changelog are in the [deki-terrain reference](https://dekiengine.github.io/deki-terrain/).
