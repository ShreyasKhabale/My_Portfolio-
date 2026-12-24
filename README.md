# Personal Developer Portfolio

![Developer portfolio banner](docs/assets/portfolio-banner.svg)

A responsive, dark-themed developer portfolio built with React and TypeScript. It presents project work, technical interests, skills, hackathon participation, development journey, GitHub activity, and contact links in one interactive site.

## Overview

This repository contains the frontend source for the portfolio of **Shreyas Bajeerao Khabale**, a second-year B.Tech Information Technology student at MIT Academy of Engineering (MITAOE).

The content is maintained in structured TypeScript data, while the interface is composed from reusable React components. The visual direction uses a dark interface, animated accents, and a cyan-forward visual language.

## Portfolio sections

- **Hero:** profile introduction, headline, and primary actions.
- **About:** academic context, engineering interests, and approach to building software.
- **Skills:** categorized technical skills and tools.
- **Projects:** selected work, descriptions, technologies, and links where available.
- **Hackathons:** participation and recorded outcomes.
- **Journey:** learning and project-development milestones.
- **GitHub showcase:** repository/profile-oriented presentation.
- **Contact:** professional contact and external profile links.
- **Resume modal:** in-site resume presentation.

The project content and profile details are centralized in src/data/portfolioData.ts.

## Technology stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4
- Motion for interface animation
- Lucide React for icons
- Google GenAI SDK dependency (availability of a particular AI feature depends on its implementation and runtime configuration)

## Architecture

```mermaid
flowchart TD
    Main["src/main.tsx"] --> App["src/App.tsx"]
    App --> Nav["Navbar + Hero"]
    App --> Profile["About + Skills + Journey"]
    App --> Work["Projects + Hackathons + GitHub showcase"]
    App --> Contact["Contact + Footer"]
    App --> Resume["Resume modal"]
    Data["src/data/portfolioData.ts"] --> Profile
    Data --> Work
    Data --> Contact
    Assets["src/assets/images"] --> Work
    Assets --> Nav
```

## Run locally

### Requirements

- Node.js 22 recommended.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/ShreyasKhabale/My_Portfolio-.git
cd My_Portfolio-
```

### 2. Install dependencies

```bash
npm install
```

The repository includes a bun.lock file, so Bun can also be used if preferred:

```bash
bun install
```

Use one package manager consistently and avoid mixing lockfiles/install commands in the same working copy.

### 3. Start the development server

```bash
npm run dev
```

The Vite development server is configured for port 3000 and listens on all interfaces. Open http://localhost:3000.

### 4. Production build

```bash
npm run lint
npm run build
npm run preview
```

The production output is written to dist/.

## Project structure

```text
.
├── docs/assets/           # Project banner artwork
├── public/                 # Public static assets
├── src/
│   ├── assets/images/      # Portfolio and project visuals
│   ├── components/         # Page sections and reusable UI
│   │   └── ui/             # Animation and visual primitives
│   ├── data/
│   │   └── portfolioData.ts
│   ├── lib/
│   ├── App.tsx             # Page composition and modal state
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Updating portfolio content

Most profile, skills, projects, achievements, and journey content is defined in src/data/portfolioData.ts.

When adding or updating a project:

1. Update the relevant project entry and its technology list.
2. Add a visual under src/assets/images/ if a project image is needed.
3. Use a valid public repository or live-demo URL; omit links that are not ready.
4. Keep team attribution accurate for collaborative projects.
5. Do not describe planned functionality as shipped functionality.

The Vite configuration includes a build hook that copies src/assets into the production output because some project image paths are root-relative. Preserve this behaviour unless the asset paths are migrated and verified.

## Deployment

This is a Vite frontend. It can be deployed to a static hosting provider that supports SPA fallback routing. Configure the build command as npm run build and the output directory as dist.

No deployment provider is assumed by this README. Set the correct base path and SPA rewrite rules for the host you choose.

## Notes

- Keep API keys and private credentials out of client-side code and Git history.
- Review profile links, contact information, project statuses, and team credits before publishing.
- Run the production build after changing image paths or Vite configuration.

## Visual assets and demo captures

The banner above is original portfolio artwork, not a screenshot of the deployed website. The repository contains visual assets used by the interface, but no verified browser capture or recorded walkthrough is currently committed. A real browser screenshot or short walkthrough can be added after the deployed site is reachable and checked.

## License

No license file is currently included. Contact the repository owner before reusing or redistributing this project.
