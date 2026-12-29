# Security Policy

## Supported Versions

Only the latest released major version on the `main` branch receives security
updates and dependency patches.

| Version | Supported |
| ------- | --------- |
| 1.0.x   | Yes       |
| < 1.0.0 | No        |

## Reporting a Vulnerability

This project is a static client-side React landing page with no backend service,
database, or authentication layer. However, if you discover a vulnerability in
the source code, build configuration, GitHub Actions workflows, or dependencies:

1. **Do not** open a public GitHub issue for sensitive security findings.
2. Use GitHub's **Private Vulnerability Reporting** (Security Advisories) feature
   on the repository, if enabled, or contact the repository maintainers privately.
3. Include a clear description, reproduction steps, affected files or versions,
   and suggested remediation if available.

## Security Practices

- Never commit `.env` files, API keys, access tokens, or secrets.
- Automated dependency updates are configured via `.github/dependabot.yml`.
- Pull requests are validated by GitHub Actions CI before merging into `develop`
  or `main`.
