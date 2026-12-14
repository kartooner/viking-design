# Viking Design Framework: MCP Tooling Strategy

The Viking Design Framework checks which Model Context Protocol (MCP) servers are connected and routes some output to them. Markdown is always the baseline. Every role's deliverable must still be readable as text, because the next role builds on it.

## 🛠️ MCP Detection Logic

At the start of a session, the orchestrator checks for these MCP tools:

| MCP Server | Viking Use Case | Assigned Agent |
|---|---|---|
| **Pencil MCP** | Rapid Generative UI prototyping (.pen files) | **5. Loki** |
| **Figma MCP** | Production-grade visual design and tokens | **5. Loki / 7. Thor** |
| **Miro/FigJam MCP** | System Mapping (Things, States, Rules) | **4. Heimdall** |
| **GitHub/GitLab MCP** | PRD ingestion and technical handoff | **1. Odin / 7. Thor** |
| **Web Browser MCP** | Research and competitive analysis | **2. Mimir** |

If a tool is requested but not connected, fall back to compact Markdown and say so plainly.

---

## 🛡️ Tool-Specific Agent Mandates

### 4. Heimdall (Systems Architect) + Miro/FigJam
If a whiteboard MCP is connected, Heimdall can draw the **Things, States, Rules** map on the canvas. He still gives the Markdown map, so Loki has something to build from.

### 5. Loki (Flow Designer) + Pencil/Figma
If a design MCP is connected, Loki can render the UI recipes as frames or components. The written recipe still comes first: the rules, states, and edge cases are the deliverable, and the frames show it.

### 7. Thor (Handoff Specialist) + Figma
Thor hands off normative tokens through `DESIGN.md`. If Figma is connected, Thor can offer to sync those tokens to Figma variables. Ask before writing to the user's Figma file.

---

## 🚀 Usage in Command Loop

When a design tool is connected, say so in one line at the start of the session. For example:

`> Detected: Pencil MCP, GitHub MCP. Loki will render recipes as .pen frames.`
