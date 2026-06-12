# Security Policy

## Supported Versions

The current `main` branch and tagged stable releases are supported with security fixes.

## Reporting A Vulnerability

Do not open a public issue for suspected secrets, vulnerabilities, or exploitable behavior. Report privately to the project maintainers through the repository's private security contact or GitLab security reporting channel.

Include:

- Affected version or commit
- Reproduction steps
- Expected impact
- Any logs or proof of concept that do not expose real secrets

## Security Tooling

This repository uses:

- Gitleaks for secret scanning
- `npm audit --audit-level=high` for dependency auditing
- GitLab CI security jobs
- Pre-commit hooks for local checks

## AI Provider Keys

AI provider keys are Bring Your Own Key values entered by the user at runtime. They are request-scoped, kept in browser
memory only, and sent directly to the backend for the selected AI request. Do not add provider keys to source files,
Docker files, compose files, test fixtures, logs, screenshots, or documentation examples.

The AI backend redacts request-scoped keys from provider error messages and does not persist them.
