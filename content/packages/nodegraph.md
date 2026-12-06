---
title: "deki-nodegraph"
card: "The node canvas that visual tools are built on."
slug: "nodegraph"
category: "gameplay"
summary: "The node graph canvas: an editor window, undo, domains and node registration, with no opinion about what the nodes mean."
repo: "https://github.com/dekiengine/deki-nodegraph"
cover: "/img/packages/nodegraph.png"
---
`deki-nodegraph` is the container and the canvas, not a graph language. It loads a compiled graph asset at runtime and hosts the editor window that authors one. Nothing in it knows what a node does. A consuming package declares its own node types and its own graph domain, and this package draws and runs them.

Every component it adds, every exported property and its changelog are in
the [deki-nodegraph reference](https://dekiengine.github.io/deki-nodegraph/).
