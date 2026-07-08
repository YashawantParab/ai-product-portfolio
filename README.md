# Yashawant Parab — AI Product Manager Portfolio

A portfolio website positioning Yashawant Parab for Senior / Lead Product
Manager and AI Product Manager roles across AdTech, energy/regulation,
telecom/connectivity, and OTT/media platforms. Built as a set of detailed
product case studies rather than a freelance/developer showcase.

## Stack

- **Next.js 16** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Base UI primitives)
- **Framer Motion** for scroll-in motion
- **Recharts** for the impact/metric charts
- **Lucide React** for icons

## Project structure

```
src/
  app/
    page.tsx                 Homepage
    projects/page.tsx        Projects overview (with domain filters)
    projects/[slug]/page.tsx Case study template (12-section structure)
    about/page.tsx
    resume/page.tsx
    contact/page.tsx
  components/                Shared UI (Navbar, ProjectCard, DecisionCard,
                              ArchitectureDiagram, ImpactChart, etc.)
  data/projects.ts           All project + case-study content (source of truth)
  types/project.ts           TypeScript shape for a project/case study
  lib/accent.ts               Accent-color → Tailwind class mapping
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating project / case study content

All copy for the four case studies (AdOps Signal, Regulatory Impact Agent,
HomeNet Assurance MVP, StreamOS Control Plane) lives in a single file:

```
src/data/projects.ts
```

Each entry is a `Project` object (shape defined in `src/types/project.ts`)
covering the hero, executive summary, problem, personas, workflow, AI/system
design, architecture layers, key decisions, metrics, risk distribution,
product modules, roadmap, and interview talking points. To add a new case
study:

1. Add a new `Project` object to the `projects` array in `src/data/projects.ts`.
2. Add its `domainFilter` to `domainFilters` if it introduces a new domain.
3. The route `/projects/[slug]` and the `/projects` overview page pick it up
   automatically — no page code changes needed.

Metrics are explicitly labeled as a **simulated MVP impact model** — update
the numbers, but keep that framing rather than presenting them as real
production results.

## Replacing placeholder links

The following are placeholders and should be replaced with real values:

- `liveDemoUrl` / `githubUrl` in `src/data/projects.ts` (currently `"#"`)
- LinkedIn, GitHub, and email links in `src/components/footer.tsx` and
  `src/app/contact/page.tsx`
- `src/app/resume/page.tsx` links to `/resume.pdf` — add the actual file to
  `public/resume.pdf`
- `metadataBase` URL in `src/app/layout.tsx`

## Build & lint

```bash
npm run lint
npm run build
```

## Deploying on Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Vercel, "Add New Project" → import the repository. Framework preset
   (Next.js) is detected automatically; no environment variables are
   required.
3. Deploy. Every push to the default branch redeploys automatically.

Alternatively, from the CLI:

```bash
npx vercel
```
