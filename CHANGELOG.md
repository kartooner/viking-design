# Changelog

## 1.3.0 · 2026-12-24

### Added
- Paper is a named design canvas. Loki can offer to render UI recipes there.
- Storybook is a named component source. Thor looks up the components a team already has before writing a spec.
- Odin's audit checks the rendered page when a browser or accessibility tool is connected, such as Chrome DevTools or axe. If it can't, it says so.
- Mimir uses a connected research library, such as Dovetail, for findings from the team's own users.
- Product analytics (Amplitude, PostHog) for Tyr and pattern libraries (Mobbin) for Loki.
- `tooling.md`: ask before writing to any connected tool. Before, this only covered syncing tokens to Figma.
- `tooling.md`: what to do with in-house tools, and when several tools fit, none fit, or a connected tool fails.

### Changed
- Viking matches connected tools by the job they do, not by brand. The named tools are examples, so others that do the same job work without a new release. None are required.
- README says how Viking fits next to other skills and plugins, and how to have Claude make it a plugin or Gemini make it a skill.

### Not tested yet
- The tools added in this release are named from their vendors' docs. None has had a live run with Viking.

## 1.2.2 · 2026-12-24

### Added
- `examples/grocery-recipes.md`: a grocer wants AI to build recipes from a shopper's list. It's now the lead worked example, and it uses the sources added in 1.2.0.
- `viking-detect` reports the line of each finding, and reports every match instead of one per file.
- `viking-detect` catches purple/blue gradients in Tailwind classes, in either color order, across several lines, and in radial and conic gradients.

### Changed
- `examples/expense-receipts.md`: the system map names the AI collaboration mode and where the employee evaluates the output, as `map.md` asks.

### Fixed
- `viking-detect` no longer flags Interstate, or `cursor: pointer` in minified CSS, as the Inter font.

### Removed
- The old landing page plan and spec in `docs/superpowers/`. That page lives in another repo.

## 1.2.1 · 2026-12-14

### Changed
- SKILL.md description now says when to use the skill, so it loads for the right requests.
- `tooling.md`: design tools add to the Markdown deliverable, never replace it. Heimdall still writes the map as text when a whiteboard is connected. Thor hands off tokens through `DESIGN.md` and asks before syncing them to Figma, instead of pushing automatically.
- README describes tool detection the way SKILL.md does it.

### Fixed
- README and `skill-chain.md` said Odin leads the 5 Gates. Mimir runs them and Odin signs off, as SKILL.md and both agent profiles say.

## 1.2.0 · 2026-12-14

### Added
- UX canon: Greg Storey's *Creative Intelligence*, with Erik Sagen's *AI as a Thought Partner, Not a Shortcut* as a companion. Collaboration modes, the Evaluate step, validation checkpoints, the sandwich check, and AI disclosure as a mirror.
- UX canon: Gothelf and Seiden's *Lean UX*. Outcomes over outputs, the Lean UX hypothesis, and risk/value prioritization.
- UX canon: Kuang and Fabricant's *User Friendly*. Design error over user error, and actual state over commanded state.
- `map.md`: name the AI collaboration mode and the evaluate point at each AI touchpoint.
- Agent profiles reference the new sources in their canon lenses.

### Fixed
- `ux-canon.md` had two sections numbered 4.

## 1.1.1 · 2026-12-14

### Changed
- Package renamed from `viking-design-framework` to `viking-design`.
- README shows the current version.

### Fixed
- Terminal instructions now use `npx github:kartooner/viking-design <command>`. The old `npx viking-design` failed because the package isn't on npm.

## 1.1.0 · 2026-10-25

### Added
- **The Mirror Rule:** fix the instance, reflect the pattern. Added to SKILL.md's core methodology, the system map, the Risk gate, Heimdall's mandates and output, Odin's governance questions, and the worked example.
- `examples/expense-receipts.md`: a full worked run of the chain, from the 5 Gates to handoff and audit.
- Output format for 5. Loki (Flow Designer), so every role now has a defined deliverable.
- `/viking-design shape`, `craft`, and `document` documented in the README.
- Smoke tests (`npm test`) covering the slop detector, the `DESIGN.md` drafter, the CLI, and doc consistency.
- `npm run setup` now copies the skill into `~/.claude/skills/viking-design`.

### Changed
- Gate 2 (Logic) now asks "Is there a clear path to the answer?" A checklist still means use a script; guesswork the AI can't explain now means stop. Matches [Do You Actually Need AI?](https://medium.com/@kartooner/do-you-actually-need-ai-f45ae9e19ccf).
- Odin has guidance for pushing back on AI-for-its-own-sake. Bragi has example language for uncertainty.
- One command name everywhere: `/viking-design`. SKILL.md and the tooling guide used `/vikingdesign`.
- The CLI is Node only. The Python script and the Windows `.cmd` wrapper are gone, so Python is no longer required. The `vikingdesign` bin alias was removed with them.
- SKILL.md: chain listed in order, numbering fixed, Odin's audit moved after the chain.
- Scope guardrails are friendlier. Off-topic requests get redirected in one line instead of a scripted refusal.
- Agents are dispatched with whatever subagent tool the host has, or run in turn when there isn't one.
- `viking-document` scans real files and won't overwrite an existing `DESIGN.md` without `--force`. Before, it wrote the same placeholder tokens every time.

### Fixed
- `viking-detect` now scans folders. `audit .` used to check nothing.
- `viking-detect` no longer misses repeat violations in later files. Its rules used global regexes, which keep state between `.test()` calls.
- Impeccable link points to [pbakaus/impeccable](https://github.com/pbakaus/impeccable).
- Removed references to files that don't ship (`AGENTS.md`) and tools that don't exist (`invoke_agent`).

## 1.0.0 · 2026-05-24

First public release.
