# Contributing to Northfield University Landing Page

Thank you for your interest in contributing to this project! To keep the
codebase clean and maintain an enterprise-grade Git workflow, please follow the
guidelines below.

## Branching Strategy

- **`main`**: Production-ready code only. Never push directly to `main`.
- **`develop`**: Integration branch for completed features and fixes.
- **`feature/<short-description>`**: New UI sections, enhancements, or components.
- **`fix/<short-description>`**: Bug fixes and visual or accessibility corrections.
- **`docs/<short-description>`**: Documentation updates (`README.md`, guides, changelog).
- **`ci/<short-description>`**: GitHub Actions and automation updates.

Always branch off `develop` and open Pull Requests targeting `develop`.

## Commit Message Convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(optional scope): <short imperative summary>
```

Allowed types:

- `feat`: New feature or section
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Formatting or CSS adjustments with no behavior change
- `refactor`: Code restructuring without behavior changes
- `test`: Adding or updating tests
- `chore`: Maintenance, dependencies, or tooling
- `ci`: CI/CD workflow configuration

Examples:

```text
feat(programs): add category filter and details dialog
fix(navbar): restore focus when closing mobile menu
docs: update local development instructions
ci: add Node LTS caching to GitHub Actions workflow
```

## Development Workflow

1. Sync with `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Create a topic branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Install dependencies:
   ```bash
   npm ci
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Verify code quality before committing:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
6. Commit using Conventional Commits and push your branch.
7. Open a Pull Request targeting `develop` using the PR template.
8. Wait for all CI checks and code review approvals before merging.

## Code Quality Standards

- Use semantic HTML5 landmarks and proper heading hierarchy.
- Keep components small, focused, and reusable.
- Never introduce unused dependencies or commit secrets/build outputs.
- Respect `prefers-reduced-motion` for animations and ensure visible focus states.
- Include or update tests for interactive behavior changes.
