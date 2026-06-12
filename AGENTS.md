# Agent Guide

## Architecture

Uncover Truth is a JavaScript monorepo with npm workspaces:

- `client/`: React 18 and Vite UI.
- `server/`: Express API and static file server.
- `shared/`: CommonJS puzzle definitions and validation helpers.
- `test/`: Vitest tests for shared logic, API behavior, and client rendering.

## Instructions For AI Contributors

- Preserve existing game behavior and visual design.
- Do not migrate to TypeScript.
- Do not add `tsconfig.json`.
- Do not commit generated dependency, coverage, or build artifacts.
- Prefer minimal, testable changes.
- Keep documentation at the repository root when it is required by compliance checks.

## Validation

Run:

```bash
npm run lint
npm run format:check
npm run knip
npm run test
npm run coverage
npm run audit
npm run build
```
