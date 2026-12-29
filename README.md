# Northfield University — College Landing Page

A responsive, accessible university landing page built with **React**, **Vite**, **HTML5**, and **CSS3**, structured to demonstrate an industry-standard **Git and GitHub engineering workflow** (branching strategy, Conventional Commits, Pull Request & Issue templates, Dependabot, automated CI via GitHub Actions, automated testing, and semantic versioning).

> **Note:** Northfield University is a fictional showcase institution created solely for this project. The admissions inquiry form runs client-side only and does not store or transmit personal data.

## Campus Imagery Preview

![Northfield University golden-hour campus quad](./src/assets/hero-campus.jpg)

## Features

- **11 Complete Landing Page Sections:**
  1. Sticky Responsive Navigation Bar with mobile drawer and active-section highlighting
  2. Hero Section with golden-hour campus photography and key university stats ribbon
  3. About Our College with institutional pillars and campus library showcase
  4. Academic Programs with interactive category filtering (`All`, `Undergraduate`, `Graduate`, `Research`) and a native `<dialog>` curriculum details modal
  5. Why Choose Us highlights grid
  6. Campus Life overview with residential experiences and community figures
  7. Facilities showcase (Alder Science & Innovation Lab, Whitman Performing Arts & Lecture Hall, Central Research Library)
  8. Student Testimonials using semantic `<figure>` / `<blockquote>` / `<figcaption>` markup
  9. Call-to-Action & Admissions Inquiry section with deadlines and validated client-side form
  10. Contact Information cards
  11. Accessible multi-column Footer with social links and campus address
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Accessibility & Performance:**
  - Skip-to-content link, single semantic landmarks (`header`, `main`, `footer`), sequential heading hierarchy
  - Keyboard-operable mobile menu (`Escape` to dismiss) and native `<dialog>` focus management
  - Explicit form `<label>` associations, `autocomplete` attributes, and `aria-live` status/error announcements
  - `fetchPriority="high"` on the hero LCP image and `loading="lazy"` on below-the-fold images
  - Motion-safe scroll reveals respecting `prefers-reduced-motion`
- **Local Bundled Assets:** All five editorial campus images live in `src/assets/` and are bundled by Vite (zero broken external image links).

## Technology Stack

| Layer | Technology |
| --- | --- |
| UI Library | React 19 |
| Build Tool | Vite 6 |
| Styling | Modern CSS3 (Custom Properties, Grid, Flexbox, Logical Properties) |
| Icons | React Icons (`react-icons`) |
| Linting | ESLint 9 (Flat Config + React Hooks & Refresh rules) |
| Testing | Vitest 3 + React Testing Library + jsdom |
| CI Automation | GitHub Actions (`.github/workflows/ci.yml`) |

## Project Directory Structure

```text
northfield-university/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   └── ci.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── public/
│   └── crest.svg
├── src/
│   ├── assets/
│   │   ├── about-library.jpg
│   │   ├── campus-life.jpg
│   │   ├── facility-auditorium.jpg
│   │   ├── facility-lab.jpg
│   │   └── hero-campus.jpg
│   ├── components/
│   │   ├── About.css / About.jsx
│   │   ├── AdmissionsCTA.css / AdmissionsCTA.jsx
│   │   ├── CampusLife.css / CampusLife.jsx
│   │   ├── Contact.css / Contact.jsx
│   │   ├── Facilities.css / Facilities.jsx
│   │   ├── Footer.css / Footer.jsx
│   │   ├── Hero.css / Hero.jsx
│   │   ├── Navbar.css / Navbar.jsx
│   │   ├── Programs.css / Programs.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Testimonials.css / Testimonials.jsx
│   │   └── WhyChooseUs.css / WhyChooseUs.jsx
│   ├── data/
│   │   └── universityData.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── test/
│   │   ├── App.test.jsx
│   │   └── setup.js
│   ├── App.jsx
│   └── main.jsx
├── .editorconfig
├── .gitattributes
├── .gitignore
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── eslint.config.js
├── index.html
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── SECURITY.md
└── vite.config.js
```

## Getting Started

### Prerequisites

- **Node.js** `>= 20.0.0` (LTS recommended)
- **npm** `>= 10.0.0`
- **Git**

### Installation

```bash
git clone <YOUR_REPOSITORY_URL>
cd northfield-university
npm ci
```

### Local Development

```bash
npm run dev
```

Vite will start a local development server (by default at `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the optimized production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all JavaScript and JSX files |
| `npm test` | Run Vitest unit and component tests once |
| `npm run test:watch` | Run Vitest in interactive watch mode |

## Git Workflow & Branching Strategy

This repository follows a structured Gitflow-inspired model:

```mermaid
flowchart LR
  feat["feature/*, ci/*, docs/*"] -->|PR + CI Pass| dev["develop"]
  fix["fix/*"] -->|PR + CI Pass| dev
  dev -->|Release PR + CI Pass| main["main (v1.0.0)"]
```

- **`main`**: Production-ready code only. Releases are tagged with semantic versions (`v1.0.0`, etc.).
- **`develop`**: Integration branch where completed work is merged and verified.
- **`feature/*`**: New UI sections, features, or enhancements.
- **`fix/*`**: Bug fixes and accessibility/layout corrections.
- **`docs/*`**: Documentation updates.
- **`ci/*`**: CI/CD workflow configuration updates.

### Conventional Commits

All commits follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation update
- `style:` Formatting or CSS change with no behavior change
- `refactor:` Code improvement without behavior change
- `test:` Test additions or updates
- `ci:` CI/CD workflow changes
- `chore:` Maintenance, dependencies, or release preparation

## CI/CD Pipeline

The GitHub Actions workflow in [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs automatically on:

- Every push to `main` or `develop`
- Every Pull Request targeting `main` or `develop`

Pipeline steps:
1. Checkout repository (`actions/checkout@v4`)
2. Set up Node.js 22 LTS with npm cache (`actions/setup-node@v4`)
3. Install locked dependencies (`npm ci`)
4. Lint code (`npm run lint`)
5. Execute automated tests (`npm test`)
6. Build production bundle (`npm run build`)
7. Write a job summary to `$GITHUB_STEP_SUMMARY`

> **Deployment Note:** `.github/workflows/deploy.yml` is intentionally omitted until a hosting target (such as GitHub Pages, Netlify, or Vercel) is configured.

> **Status Badge Setup:** Once this repository is published to GitHub, add your real workflow badge near the top of this README:
> `![CI](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml/badge.svg)`

## Contributing

Contributions are welcome! Please review [CONTRIBUTING.md](./CONTRIBUTING.md), follow our [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and report any security issues privately according to [SECURITY.md](./SECURITY.md).

## License

This project is licensed under the [MIT License](./LICENSE).

## Maintainers

Maintained by the repository owners and contributors listed on the GitHub repository page.
