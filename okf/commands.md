---
type: Reference
description: Build, test and type-check commands for opencode-workflows, with healthy output and a Windows gotcha.
tags: [commands, build, test, ci]
generated: { by: claude-code, at: 2026-12-10 }
sources:
  - id: ci
    resource: ../.github/workflows/ci.yml
    title: CI workflow
  - id: pkg
    resource: ../package.json
    title: package.json scripts
---

# Commands

Needs Node.js 22 or newer and npm. Bun 1.4.2 is a devDependency (`npx bun`).

| Job | Command | Healthy result |
| --- | --- | --- |
| Install | `npm ci` | exit 0 |
| Type-check (lint gate) | `npx tsc --noEmit` | exit 0, no output |
| Unit and parity tests | `npm test` (`bun test tests/unit tests/parity`) | see below |
| Offline e2e harness | `npx bun test tests/e2e/harness.test.ts` | `0 fail` |
| Build | `npm run build` | writes `dist/index.js`, `dist/tui.js`, `dist/gui-experimental.cjs` |
| Pack check | `npm pack --dry-run` | lists `dist/`, `workflows/` and docs |
| Live e2e (opt-in, costs money) | `OPENCODE_E2E=1 npx bun test tests/e2e --timeout 600000` | needs `OPENAI_API_KEY` |

Healthy test output (observed 2026-12-10 with bun 1.4.5):

```text
 999 pass
 0 fail
 4120 expect() calls
Ran 999 tests across 34 files. [108.57s]
```

CI (`ci.yml`) runs install, type-check, unit and parity tests, the offline
harness, build and pack on Linux, Windows and macOS.[^ci] There is no
separate linter; `tsc --noEmit` is the static check.[^pkg]

## Gotcha on this workstation

Observed 2026-12-10: the npm-installed `node_modules/bun/bin/bun.exe` does not
start here ("not compatible with the version of Windows you're running"), so
`npx bun ...` and `npm test` fail. A globally installed bun (winget, 1.4.5)
works: run `bun test tests/unit tests/parity` and `bun scripts/build.ts`
directly. [LIKELY] cause: CPU or OS build mismatch of the bundled binary.

[^ci]: ../.github/workflows/ci.yml
[^pkg]: ../package.json
