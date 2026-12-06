---
title: "deki-trees"
card: "Trees grown from a few numbers, with no model files."
slug: "trees"
category: "gameplay"
summary: "Trees grown from a few numbers when the scene loads, with no model files: an oak, an aspen, a tupelo, a fir, or your own."
repo: "https://github.com/dekiengine/deki-trees"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/trees.png"
---
Add a **Mesh** and a **Tree** to an object and pick a **Preset**: Oak, Aspen, Tupelo or Fir. **Seed** gives another tree of the same kind, and **Custom** shows every number behind it. The tree is grown when the scene loads and again whenever a number changes, so there is no model file to ship.

The wood is grown as Weber and Penn's model grows it (SIGGRAPH 1995), the model behind Arbaro and Blender's Sapling, so a tree from those tools can be typed in.

The leaves are made the way games make soft foliage. A broadleaf crown is a few solid masses with cards of leaves on their surface, so the outline is leafy and the inside costs no cut-out pixels. A fir has fronds over a solid hull. The whole crown is lit as one round thing.

A tree draws less the smaller it is on the screen, with nothing to set: its leaves give way to fewer, larger ones, and its twigs drop out. Up close a tree is about 2,700 to 3,300 triangles. **Detail** keeps fewer leaf cards on a small board. Further away still, `deki-impostors` draws it as one card.

It draws on a GPU or with deki-3d's software rasteriser. Experimental, new in 0.50. Every component, property and the changelog are in the [deki-trees reference](https://dekiengine.github.io/deki-trees/).
