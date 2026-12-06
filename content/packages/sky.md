---
title: "deki-sky"
card: "A sky and a time of day: sun, moon, stars, clouds and weather."
slug: "sky"
category: "gameplay"
summary: "A sky worked out from how air scatters sunlight, and a Time of Day that moves the sun and lights the scene to match: sun, moon, stars, clouds, fog and weather, and a Stylized look."
repo: "https://github.com/dekiengine/deki-sky"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/sky.png"
---
Add an object with a **Mesh** and a **Sky**, and a **Time of Day** with a sun Light and an ambient Light. Set the **Hour** and press Play: the clock runs.

The sky is worked out from how air and haze scatter sunlight, so it is blue at noon, orange and pink at sunset, and dark blue under the moon. The sun's light gets weaker and warmer as it sinks, and the ambient light takes the sky's colour. After sunset the same Light becomes the moon, so shadows carry on at night.

Day length, the day of the year and the latitude move the sun as they do on Earth. The moon can be always full or follow its real phases, rising about 50 minutes later each day. Around new moon the nights are dark and the stars bright.

Clouds hold back the sun and turn the light grey: an overcast day is soft, a storm much darker, and lightning lights the scene in flashes. Fog and weather come with it, and the Stylized look grades the whole scene.

**Night Glow** shows a mesh only in the dark, fading in at dusk: a lamp's pool of light, a lit window, fireflies.

It runs at 30 frames a second on the Anbernic RG40XX H. Experimental, new in 0.50. Every component, property and the changelog are in the [deki-sky reference](https://dekiengine.github.io/deki-sky/).
