---
title: "deki-impostors"
card: "Far objects drawn as one lit card."
slug: "impostors"
category: "gameplay"
summary: "Far objects drawn as one lit card baked from their mesh, with an Impostor Baker window."
repo: "https://github.com/dekiengine/deki-impostors"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/impostors.png"
---
An **Impostor** beside a Mesh draws it as a picture of itself while it is small on the screen: one card where the mesh is hundreds or thousands of triangles.

The editor bakes the pictures from whatever the Mesh draws, a model or a tree grown in code, from all round and above. It bakes again by itself when the mesh changes. **Tools > 3D > Impostor Baker** bakes a model with no object in the scene and shows what a far object looks like from any side.

Each picture keeps which way the surface faces, so the GPU lights the card as it lights the mesh, and cards cast shadows. On the Anbernic RG40XX H a meadow of cards is within 1 to 2% of the whole trees' brightness. The card turns to the eye in the vertex shader, so a batch costs the CPU nothing a frame, and mipmaps keep far cards from flickering.

`deki-placement` uses it for far trees and rocks. Experimental, new in 0.50. Every component, property and the changelog are in the [deki-impostors reference](https://dekiengine.github.io/deki-impostors/).
