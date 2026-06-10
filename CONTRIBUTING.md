# Contributing

Thank you for improving Uncover Truth. This project is a JavaScript-only React/Vite and Express application; do not migrate it to TypeScript or change frameworks as part of routine contributions.

## Setup

```bash
npm install
npm run build
npm run dev
```

Open `http://localhost:3000`.

## Branching

- Use `main` for release-ready code.
- Use short feature branches such as `feature/add-puzzle-tests` or `fix/server-validation`.
- Keep changes focused and avoid unrelated refactors.

## Commit Conventions

Use conventional commit prefixes when possible:

- `feat:` for user-facing features
- `fix:` for bug fixes
- `docs:` for documentation
- `test:` for tests
- `ci:` for pipeline updates
- `chore:` for maintenance

## Pull Requests

Before opening a merge request, run:

```bash
npm run lint
npm run format:check
npm run knip
npm run test
npm run coverage
npm run audit
npm run build
```

Include a short summary, test results, and any security or compatibility notes.

## Coding Standards

- Preserve existing application behavior unless the issue explicitly requires a change.
- Keep source files in JavaScript.
- Add tests for changed logic or user-visible behavior.
- Do not commit generated artifacts such as `node_modules/`, `client/dist/`, or `coverage/`.
