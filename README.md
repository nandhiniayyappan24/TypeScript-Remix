# TypeScript Remix — Monolithic (ts5.7)

Remix full-stack monolithic project for **ts5.7** targeting **TypeScript 5.7.3**.

## Project type

- **Language:** TypeScript
- **Scenario:** 1 - Monolithic
- **Project type:** Remix Full-stack Application
- **Module:** flat (single module)

## Supported tools (from Alternative Tools Enterprise Mapping Matrix)

- cccc
- debtmap
- reson
- oxlint
- Bearer CLI
- CVE Lite CLI
- license-checker-rseidelsohn
- @sigstore/cli
- @nodesecure/cli
- monocart-coverage-reports
- oxc-coverage-instrument
- mewt
- TraceGraph (@tracegraph/trace-js)
- diff-cover
- ts-unused-exports
- red-dragon + oxc-coverage-instrument
- Opengrep
- red-dragon
- git-hot
- covgate

## Build

```bash
npm install
npm run build
npm test
npm run typecheck
```

## Run (local URL)

```bash
npm run dev
```

Then open **http://localhost:5173** (Remix v2) or **http://localhost:3000** (Remix v1).

Health endpoint: **http://localhost:5173/health** or **http://localhost:3000/health**

## Project layout

| Path | Role |
|------|------|
| `app/` | Remix application (routes, services, analysis fixtures) |
| `tests/` | Vitest unit tests |
| `tools/` | 20 alternative QA tools + TypeScriptRemix.Tools integration |
| `tools/runToolIntegration.mjs` | Logs all tool connections after build |

## Tool connection

All tools are wired through `tools/*/trigger.yaml` pointing at `package.json`, `app/`, and `tests/`.
The `tools/TypeScriptRemix.Tools/` package marks integration and runs after `npm run build`.
