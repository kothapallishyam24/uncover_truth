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
