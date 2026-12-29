# Personal Developer Portfolio

![Developer portfolio banner](docs/assets/portfolio-banner.svg)

A responsive portfolio website built with React and TypeScript. It brings together a developer introduction, skills, selected projects, hackathon activity, learning milestones, GitHub presence, and contact information.

## Overview

This repository contains the frontend source for a personal developer portfolio. The interface uses a dark visual theme, animated elements, and a cyan-forward accent system. Portfolio content is maintained separately from the page composition so profile and project details can be updated without rebuilding each section manually.

## Portfolio sections

- **Hero:** introduction, headline, and primary actions.
- **About:** academic background and engineering interests.
- **Skills:** grouped technologies and tools.
- **Projects:** selected work, summaries, and available links.
- **Hackathons:** participation and recorded outcomes.
- **Journey:** development and learning milestones.
- **GitHub showcase:** repository-focused content.
- **Contact:** professional links and contact options.
- **Resume modal:** in-site resume presentation.

The main portfolio content is centralized in src/data/portfolioData.ts.

## Technology stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4
- Motion for interface animation
- Lucide React for icons
- Google GenAI SDK dependency for AI-related integration where implemented and configured

The presence of an SDK dependency does not mean every page or interaction requires a live AI request.

## Run locally

### Requirements

- Node.js 22.12 or later is recommended for the current Vite toolchain.
- npm or Bun.
- Git.

### Clone and install

~~~bash
git clone https://github.com/ShreyasKhabale/My_Portfolio-.git
cd My_Portfolio-
npm install
~~~

Bun can also be used with the repository's Bun lockfile:

~~~bash
bun install
~~~

Use one package manager consistently in a working copy rather than mixing package managers and lockfiles.

### Development server

~~~bash
npm run dev
~~~

The Vite development server is configured for port 3000 and listens on all interfaces. Open http://localhost:3000.

### Checks and production build

~~~bash
npm run lint
npm run build
npm run preview
~~~

The production build is written to dist/.

## Project structure

~~~text
.
├── docs/assets/              # Portfolio banner artwork
├── public/                   # Public static assets
├── src/
│   ├── assets/images/        # Portfolio and project visuals
│   ├── components/           # Page sections and reusable UI
│   │   └── ui/               # Shared interface primitives
│   ├── data/
│   │   └── portfolioData.ts  # Profile, skills, projects and milestones
│   ├── lib/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
~~~

## Updating content

When changing profile or project information:

1. Update the relevant entry in src/data/portfolioData.ts.
2. Add or replace project imagery under src/assets/images/ when needed.
3. Use only working public repository and demo links.
4. Preserve accurate team attribution for collaborative work.
5. Distinguish completed features from planned or experimental features.
6. Run the production build after changing asset paths or Vite configuration.

The Vite configuration includes asset-copy behaviour for the current image path conventions. Preserve or deliberately replace that behaviour when reorganizing assets.

## Deployment

This is a Vite frontend and can be deployed to static hosting that supports the application's routing and asset paths. Use npm run build and publish the dist/ directory. Configure the correct base path and SPA fallback rules for the selected host.

## Security and maintenance

- Do not commit API keys, private credentials, or local environment files.
- Keep external profile links and contact details current.
- Avoid publishing private project URLs or personal information that should not be public.
- Recheck all demo links before presenting the portfolio.

## Visual assets

The repository banner is illustrative artwork, not a screenshot of the running site. Add real browser captures only after checking the current deployed build.

## License

No license file is currently included. Contact the repository owner before reusing or redistributing this project.
