# 在打包的工作台编译器中保留 Node 类型声明

- **Date:** 2026-11-24
- **Type:** fix
- **Scope:** `desktop`, `server`

[English](2026-11-24-packaged-workbench-node-types.md)

桌面安装包现在包含工作台 TypeScript 编译所需的 `@types/node` 与 `undici-types` 声明目录。打包产物校验器会检查暂存目录中的每个声明文件，避免后续打包改动静默留下空包壳。
