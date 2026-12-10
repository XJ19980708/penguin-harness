# Keep Node declarations in packaged workbench compilers

- **Date:** 2026-11-24
- **Type:** fix
- **Scope:** `desktop`, `server`

[中文版](2026-11-24-packaged-workbench-node-types.zh.md)

Packaged desktop apps now include the staged `@types/node` and `undici-types` declaration trees used by workbench TypeScript compilation. The packed-app verifier checks every staged declaration file so a packaging change cannot silently leave empty package shells.
