---
title: "Use an agent with the editor"
card: "Let your AI agent drive the editor for you."
category: "AI"
tab: "Use an agent with the editor"
summary: "Optional. An agent you already use can work the editor for you, over MCP or from the command line. Everything it does can be done by hand too."
toc: true
areas:
  - title: "Scene"
    text: "Create, delete, duplicate, rename and reparent objects; move, rotate, scale; add and remove components; read and set properties; undo and redo; open, save and create scenes."
  - title: "Assets"
    text: "List, import, move, create and open assets; select one in the Asset Browser."
  - title: "Project"
    text: "Create and open projects, set project settings and the startup scene, install packages, rebuild the code."
  - title: "Builds"
    text: "Pick a platform, build the firmware, flash or install it, check the toolchain, clean."
  - title: "The board"
    text: "Take a screenshot of what a connected board shows, read its frame rate and free memory."
  - title: "The window"
    text: "Screenshots of the editor or one panel, frame sequences, clicks, drags, keys and typing, open and focus panels, answer dialogs."
---

## What an agent can do

The editor has an MCP server built in. An agent connected to it gets the same
tools the editor's own command line has, about 80 of them:

{{< areas >}}

It can also read the open scene, the component list and the project settings
as MCP resources. Packages can add their own tools, and those show up in the
same list.

The longest loop this allows: change a component, rebuild, play the scene,
take a screenshot, build the firmware, flash the board, take a screenshot of
the board and read its frame rate. An agent can go round that with no one in
between. Every editor image on this site was made through these tools.

## Connect over MCP

Every editor window runs the server on its own computer only (`127.0.0.1`),
and it answers only requests that carry its token. **MCP** in the status bar,
bottom right, shows it running.

1. Open your project in the editor.
2. Right-click **MCP** in the status bar. That copies the connection URL,
   token included.
3. Give the URL to your MCP client as an SSE server.

With Claude Code, for example:

```bash
claude mcp add --transport sse deki "<the copied URL>"
```

### Keep the same address after a restart

The token is new each time the editor starts. For a setup that survives a
restart, set `DEKI_MCP_TOKEN` (16 characters or more) for both the editor and
the client, start the editor with `--mcp`, and use a fixed URL:

```bash
DekiEditor --mcp /path/to/project
```

```text
http://127.0.0.1:3000/sse?token=<your DEKI_MCP_TOKEN>
```

`--mcp-port` picks another port when 3000 is taken. Click **MCP** in the status
bar to stop the server.

## Or use the command line

An agent that can run commands doesn't need MCP at all. The same tools are on
the editor's command line:

```bash
DekiEditor --list-tools /path/to/project
```

```bash
DekiEditor --tool get_scene_info /path/to/project
```

```bash
DekiEditor --tool create_object --args '{"name": "Player"}' /path/to/project
```

`--script` runs a JSON list of steps in order and stops at the first that
fails. A step can save its result with `"as"`, and a later step can use it:

```json
[
  { "tool": "create_object", "args": { "name": "Player" }, "as": "player" },
  { "tool": "set_position", "args": { "object_id": "${player.id}", "x": 160, "y": 120 } },
  { "tool": "save_scene" },
  { "tool": "screenshot", "args": { "path": "C:/shots/player.png", "panel": "Scene View" } }
]
```

When an editor has the project open, these run in that editor and the changes
show up live. When none has, they open one minimized, without taking focus,
and leave it open. `--headless` runs them in a hidden editor that closes
afterwards, for CI.

## Watch it work

An agent works in an editor you can see. For each call that changes
something, a violet pointer moves to what the call acts on: the object's row
in the Hierarchy, the property in the Inspector, the asset, the exact pixel of
a click. A label says what it is doing, such as "Setting
SpriteComponent.color". The pointer never appears in screenshots, and it fades
after a few idle seconds.

The pointer makes each change wait 0.3 seconds. To turn it off, uncheck
**Editor Settings > MCP > Agent Pointer**, and calls run at once.

## You stay in control

- **Undo.** Scene changes an agent makes go into the same undo history as
  yours, so Ctrl+Z takes them back one at a time.
- **Questions.** When the editor would stop to ask you something in a
  dialog, it asks the agent the same way. The agent sees the dialog and has to
  answer it; nothing is agreed to for it.
- **Your desktop.** Nothing a tool does brings the editor to the front or
  takes the keyboard, so an agent can work while you use the computer for
  something else.
- **Your machine.** The server listens on loopback only and refuses requests
  without the token. Other machines on the network can't reach it.
