---
title: "deki-grass"
card: "Mesh grass round the camera, bent by the wind."
slug: "grass"
category: "gameplay"
summary: "Solid mesh grass on the Terrain round the camera, bent by the wind and cheap on a handheld's GPU."
repo: "https://github.com/dekiengine/deki-grass"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
cover: "/img/packages/grass.png"
---
Every blade is a solid shape, not a cut-out picture. A GPU that skips what a solid surface hides, as a handheld's does, draws a meadow as cheaply as any mesh its size.

Add a child with a **Mesh** and a **Grass** under the Terrain. Pick the ground **Layer** grass grows on, or paint a **Mask** on the Terrain to keep it to painted places. Radius, Spacing, Blades, Height, Width and Wind set the rest.

The CPU lays tufts out once, in rings round the camera: dense and fine near, fewer and broader far. Each frame only the tufts in view go to the GPU, at 12 bytes a corner. Each blade takes the ground's colour under it and bends with the Sky's wind. Near the edge blades shrink into the ground, so none pops in or out. Snow buries the grass, and fog and the Stylized look reach it.

On the Anbernic RG40XX H, 35 m of grass costs the CPU about 1.8 ms a frame. It draws on a GPU only.

Experimental, new in 0.50. Every component, property and the changelog are in the [deki-grass reference](https://dekiengine.github.io/deki-grass/).
