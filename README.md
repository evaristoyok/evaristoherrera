# Evaristo Herrera | Engineering portfolio

A custom, static, English-language engineering portfolio. Astro serves the content as HTML; React islands provide interactive engineering demonstrations and a lightweight Three.js architecture visualization.

## Setup

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
npm test
npm run check
npm run build
```

## C++ / WebAssembly

The CAN identifier arbitration lab has a TypeScript reference implementation and a matching C++ implementation. To enable native WebAssembly, install Clang and LLD, then run:

```sh
npm run build:wasm
npm run test:native
npm run build
```

The lab reports the actual execution engine. The worker lab is an educational, idealized scheduling visualization, not a production benchmark or a Go runtime demo. No employer source code, proprietary architecture, or confidential artifacts are included.

## Deployment

Cloudflare Pages: select the repository and the release-approved main branch, choose a Node.js 22+ build environment, build command `npm run build`, and output directory `dist`. If the environment has Clang/LLD, use `npm run build:wasm && npm run build` to include the WebAssembly asset; otherwise the TypeScript reference remains functional. The GitHub Actions workflow builds and tests both versions.

## Gitflow

- `main`: approved releases.
- `develop`: integration branch.
- `feature/*`: development changes.
- `release/*`: release preparation.

Review all public profile content before publishing.
