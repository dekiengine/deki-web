---
title: "deki-physics-2d"
card: "Bodies, colliders, ropes and hinges for 2D games."
slug: "physics-2d"
category: "gameplay"
summary: "2D physics: rigid bodies, box, circle, capsule and polygon colliders, triggers, raycasts, hinges and ropes, on a fixed step so a game plays the same at any frame rate."
repo: "https://github.com/dekiengine/deki-physics-2d"
cover: "/img/packages/physics-2d.png"
faq:
  - q: "Does Deki have physics?"
    a: "Yes, 2D physics, from Deki 0.40: add a Rigidbody 2D and a collider to an object and it falls, stacks, bounces and slides. Hinges, distance joints and ropes join bodies together."
  - q: "Does it run on a microcontroller?"
    a: "Yes. On a LilyGO T-Deck, 30 boxes moving cost 1.6 ms a step, and a pile that has come to rest costs almost nothing. Nothing is allocated while a scene runs."
  - q: "Will a stack that stands on my computer stand on the device?"
    a: "Yes. The step is fixed and solved in sub-steps, so a stack of ten boxes stands however it is set down, on a desktop and on an ESP32-S3 alike."
---
Rigid bodies that move and turn, with box, circle, capsule and convex polygon colliders of up to 8 corners. A body falls, balances and spins about the centre of its colliders, and bodies at rest go to sleep, with everything touching them, until something wakes them.

| Part | What it does |
| --- | --- |
| `Rigidbody2D` | Dynamic (moved by physics), kinematic (moved by code, pushes others) or static |
| Colliders | Box, circle, capsule and polygon, with friction and bounciness; triggers report without colliding |
| Joints | Hinges with limits and a motor, distance joints and ropes |
| Queries | Raycasts, layers, and callbacks when two things touch |

Physics runs on a fixed step, so a game plays the same at any frame rate. Each step is solved in sub-steps, which lets the weight of a stack reach the ground: ten boxes stand however they are set down, twenty with six sub-steps, the same on a desktop and on a board. Fast bodies stop at what they would otherwise jump over in one step.

Colliders and joints are drawn in the Scene View, with handles to drag a selected collider's size and corners. Details are in the [README](https://github.com/dekiengine/deki-physics-2d#readme).
