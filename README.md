# Dimas Firmansyah — Portfolio

Personal portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The homepage uses the supplied light pixel-art design: Press Start 2P headings, monospace body text, a six-color palette, square panels, hard shadows, and instant interaction states.

## Run locally

```bash
npm ci
npm run dev
```

## Verify and export

```bash
npx tsc --noEmit --incremental false
npm run build
```

The project exports static pages to `out/`. The existing GitHub Actions workflow deploys that directory to GitHub Pages when changes are pushed to `main`. Next.js downloads Google Fonts during the first build, so network access is required.

## Content and styling

- `data/experience.ts`, `data/education.ts`, and `data/skills.ts`: career, education, certifications, and skills from the October 2026 CV.
- `data/projects.ts`: existing project descriptions and original screenshots.
- `data/contact.ts`: email and WhatsApp links.
- `public/cv.pdf`: downloadable October 2026 CV.
- `app/portfolio.css`: homepage-only pixel styling and responsive layouts.

The experience dates follow the supplied CV, including Elevate Software's December 2026 end date. Skill percentages are intentionally omitted because the CV does not provide proficiency scores.

Project filters and details work locally. The contact form validates input and opens WhatsApp with a prepared message; visitors send it themselves. The research book remains at `/book/`. The hidden `/music/` route shows an empty state until a licensed track is configured in `data/music.ts`.
