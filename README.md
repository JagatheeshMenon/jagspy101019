# SHRADYASH | Jagatheesh Janardhanan

Personal portfolio built with Next.js, React and TypeScript. Includes the original artwork and interactive walkthroughs for digital modernisation, reporting, order management and retrieval-augmented generation.

## Run locally

Use Node.js 24 with npm. Open a terminal in the folder containing package.json.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000.

## Build and verify

```sh
npm run build
npm run typecheck
npm start
```

The build exports a static site to out/. The preview command uses npx serve and may ask to install the preview utility. The site assumes it is served at the domain root. A GitHub Pages project subpath requires additional path configuration for Next.js and public assets.

## Edit the portfolio

- app/page.tsx contains page sections, navigation, project selection and contact links.
- app/data.ts contains experience, skills, projects and credentials.
- app/PlatformFlow.tsx contains the image overlays, timing and walkthrough controls. Coordinates use the original 1672 by 941 diagram layout.
- app/ArchitectureDiagram.tsx and app/architecture.ts provide the fallback diagram player.
- app/globals.css controls the layout and styling.
- app/layout.tsx contains page metadata.
- public/ contains the portrait, brand artwork and four architecture diagrams.

## GitHub

Create an empty repository and upload the extracted files with package.json at the repository root. Keep the .gitignore file. Review the personal email address, portrait and project details before making the repository public. No environment variables are needed. This source export excludes the original hosting configuration and Git history.
