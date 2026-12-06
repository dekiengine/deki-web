---
title: "deki-mali"
card: "What each shader costs on an Arm Mali GPU."
slug: "mali"
category: "other"
summary: "Tools for games on an Arm Mali GPU: what each shader costs, from Arm's Mali Offline Compiler, and what the GPU did each frame, from its own counters on the board."
repo: "https://github.com/dekiengine/deki-mali"
status: "experimental"
depends:
  - deki-rendering
cover: "/img/packages/mali.png"
---
Open **Tools > Rendering > Shader Cost** and pick a `.shader`. It shows, for the Mali GPU your board names, the cycles each pixel and each vertex costs, the registers a thread uses, whether it spills to memory, and how much of the math runs at half precision. Hover a row for what bounds it.

The figures come from `malioc`, Arm's Mali Offline Compiler, part of Arm Performance Studio. It is free from Arm, but Arm's licence does not let Deki ship it, so install it yourself. Deki finds it on the PATH or where Arm's installer puts it.

On the board, a development build reads the GPU's own counters while `device_timing` measures: busy cycles, overdraw, pixels the depth test threw away, triangles kept and culled, and memory read and written each frame. Nothing goes in a scene, and it reads the driver itself, with no Arm library. So far it knows the Mali-G31 in the Anbernic RG40XX H.

Agents get the same figures as JSON from `shader_cost` and `device_timing`.

Experimental, new in 0.50. Every tool and the changelog are in the [deki-mali reference](https://dekiengine.github.io/deki-mali/).
