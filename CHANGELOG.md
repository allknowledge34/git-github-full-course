# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-29

### Added

- Complete responsive React + Vite landing page for Northfield University (fictional showcase)
- 11 sections: Navigation Bar, Hero with key metrics, About, Academic Programs, Why Choose Us, Campus Life, Facilities, Student Testimonials, Admissions CTA, Contact Information, and Footer
- Interactive Academic Programs category filter (`All`, `Undergraduate`, `Graduate`, `Research`) and native `<dialog>` curriculum details view
- Client-side validated Admissions Inquiry form with accessible error (`role="alert"`) and confirmation (`role="status"`) announcements
- Five bespoke local editorial campus images bundled cleanly from `src/assets/`
- Component and accessibility test suite with Vitest and React Testing Library (6 passing tests)
- ESLint 9 flat configuration with React Hooks and React Refresh rules
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `npm ci`, `npm run lint`, `npm test`, and `npm run build` on Node.js 22 LTS
- Enterprise repository standards: `.gitignore`, `.gitattributes`, `.editorconfig`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CONTRIBUTING.md`, `README.md`, PR/Issue templates, and Dependabot configuration

### Known Limitations

- Static frontend only: the Admissions Inquiry form displays a local confirmation message and does not persist or send submissions to a backend.
- Deployment workflow (`.github/workflows/deploy.yml`) is not yet configured.
