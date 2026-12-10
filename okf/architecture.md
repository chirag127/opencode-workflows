---
type: Architecture
description: Source layout of the opencode-workflows plugin and where each concern lives.
tags: [architecture, opencode, plugin, workflows]
generated: { by: claude-code, at: 2026-12-10 }
sources:
  - id: agents
    resource: ../AGENTS.md
    title: Upstream AGENTS.md
  - id: contributing
    resource: ../CONTRIBUTING.md
    title: Upstream CONTRIBUTING.md
  - id: pkg
    resource: ../package.json
    title: package.json
---

# Architecture

`@rphang/opencode-workflows` (v0.4.0) is an opencode v2 plugin. It adds a
`workflow` tool that runs a JS orchestration script with `agent()`,
`parallel()`, `pipeline()`, `phase()`, `log()`, `budget`, `workflow()` and
resume from a journal.[^agents] The behavior spec is `docs/PARITY.md`.

## Layout

- `src/engine.ts` and siblings (`journal.ts`, `registry.ts`, `sandbox.ts`,
  `prelude.ts`, `store.ts`, `schema.ts`): host-agnostic engine. No opencode
  imports. Tests use the fake runner in `tests/helpers/`.[^contributing]
- `src/opencode/` and `src/plugin/`: everything opencode-specific (runner,
  child sessions, permissions, steering, tools, RPC).
- `src/client/`: shared client logic (tree store, rows, resync) for both
  companions. No Solid, opentui, SDK or Node builtins.
- `src/tui/`: terminal live progress tree. `store.ts` is pure; `.tsx` only
  renders. Built to `dist/tui.js`.
- `src/gui/`: desktop app companion (experimental). `model.ts` is pure.
  Built to `dist/gui-experimental.cjs`.
- `workflows/`: saved workflow scripts shipped with the package.
- `src/index.ts` (the server entry) never imports `src/tui`, `src/gui` or
  `src/client`.

## Script sandbox

Scripts run in `psychoscript` (pinned exactly, 0.3.0). `src/sandbox.ts` hides
`require`, guards `crypto` and rejects `import()`. Host functions reject
functions and promises in their arguments.[^agents]

## Dependencies

Runtime: `psychoscript`, `acorn`, `ajv`. `@opencode/plugin` is a
devDependency and optional peer (`>=2.4.0 <3`), imported with `import type`
only. All `@opencode/*` devDependencies follow one opencode release
(2.5.1).[^pkg]

[^agents]: ../AGENTS.md
[^contributing]: ../CONTRIBUTING.md
[^pkg]: ../package.json
