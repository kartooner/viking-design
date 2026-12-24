# Viking Design Framework: MCP Tooling Strategy

The Viking Design Framework checks which Model Context Protocol (MCP) servers are connected and routes some output to them. Markdown is always the baseline. Every role's deliverable must still be readable as text, because the next role builds on it.

## 🛠️ MCP Detection Logic

At the start of a session, the orchestrator looks at the connected MCP tools and matches each one by **the job it does, not its brand**. Read the tool names and descriptions to tell. The names below are examples, not a full list. A tool that isn't named here but does the same job gets the same treatment.

| Job | Examples | Viking Use Case | Assigned Agent |
|---|---|---|---|
| **Design canvas** | Paper, Pencil, Figma | Render UI recipes as frames | **5. Loki** |
| **Whiteboard** | Miro, FigJam | System mapping (Things, States, Rules) | **4. Heimdall** |
| **Component or token source** | Storybook, Figma variables | Write specs against what already exists | **7. Thor** |
| **Code host** | GitHub, GitLab | PRD ingestion and technical handoff | **1. Odin / 7. Thor** |
| **Web browser** | Any browsing or search tool | Research and competitive analysis | **2. Mimir** |

- **One tool, several jobs.** Figma can be a canvas and a token source. Use it for each job it can do.
- **Several tools, one job.** Use the one the user named or the one that holds the project's files. If that isn't clear, ask.
- **No match.** Leave the tool alone. Other skills and tools may be using it.
- **Requested but not connected.** Fall back to compact Markdown and say so plainly.
- **Connected but failing.** Some tools need their app or dev server running. Say what failed, then carry on in Markdown.

---

## ✋ Ask Before Writing

Reading a connected file is fine when the work needs it. Before writing to a design file or whiteboard, ask. This covers every tool and every role.

- Name the file and say what you will add or change.
- A yes covers that file and that change. Ask again for a different file, or before changing or deleting work that was already there.
- If the user already asked for that change in that file, that is the yes.
- If the answer is no, or there is no answer, deliver the Markdown.

---

## 🛡️ Mandates by Job

### 4. Heimdall (Systems Architect) + whiteboard
Heimdall can offer to draw the **Things, States, Rules** map on the board. He still gives the Markdown map, so Loki has something to build from.

### 5. Loki (Flow Designer) + design canvas
Loki can offer to render the UI recipes as frames or components. The written recipe still comes first: the rules, states, and edge cases are the deliverable, and the frames show it.

### 7. Thor (Handoff Specialist) + component or token source
Before writing a spec, Thor looks up the components the team already has. He names the real component and its props, and marks anything that doesn't exist yet as new. If a lookup finds nothing, he says so and never guesses a name.

Thor hands off normative tokens through `DESIGN.md`. If the connected tool can store tokens, such as Figma variables, he can offer to sync them there.

---

## 🚀 Usage in Command Loop

When a tool matches, say so in one line at the start of the session. For example:

`> Detected: Paper (design canvas), Storybook (components). I'll ask before writing to a Paper file.`
