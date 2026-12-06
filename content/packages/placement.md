---
title: "deki-placement"
card: "Rocks, trees and props laid over the ground with a brush."
slug: "placement"
category: "gameplay"
summary: "Models laid over the Terrain with a brush, drawn in batches with levels of detail, far models as impostors, and their feet blended into the ground."
repo: "https://github.com/dekiengine/deki-placement"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
  - deki-impostors
cover: "/img/packages/placement.png"
---
Select the Terrain and pick **Place** in its brushes. **New Placement** makes a `.placement` file, and **Add Model** adds a kind of object: any model in the project. Drag over the ground and the brush lays that kind inside its ring, none nearer another than its Spacing. Shift takes them out. A stroke is one step of Undo.

Each kind has a size range, a random turn, how far it leans with the slope (a tree stands straight, a rock lies on it) and how far it sinks into the ground.

The objects are drawn in batches by squares of ground, with levels of detail, and the far ones as one card each through `deki-impostors`. That is what keeps a dressed hillside cheap on a handheld.

**Blend** takes away the hard line where a model meets the ground: its foot is drawn as the ground it stands in, fading out upwards, with a soft shade in the crease. A rock sits in the grass or sand it lies on. The **Ground Blend** component does the same for a model placed by hand, such as a cabin or a well.

Experimental, new in 0.50: the file formats may change. Every component, property and the changelog are in the [deki-placement reference](https://dekiengine.github.io/deki-placement/).
