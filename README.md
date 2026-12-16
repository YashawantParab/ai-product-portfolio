# Yashawant Parab — Senior Product Manager Portfolio

Senior Product Manager portfolio showcasing product strategy, AI-enabled
workflows, decision pipelines, operating models, and technical product
architecture across complex domains — AdTech operations, AI governance,
energy regulation, telecom connectivity, and OTT/media platforms.

The site is built as a set of detailed product case studies, each covering
strategic context, target users, product strategy, workflow design, AI
leverage, product architecture and decision pipeline, key product decisions,
MVP scope, measurement focus, and roadmap.

## Stack

- **Next.js 16** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Base UI primitives)
- **Framer Motion** for scroll-in motion
- **Recharts** for the risk-distribution chart
- **Lucide React** for icons

## Pages / routes

- `/` — Homepage
- `/projects` — Projects overview (featured + domain sections, with filters)
- `/projects/[slug]` — Case study template, one per project
- `/product-approach` — Operating model and product approach
- `/about` — Professional profile and background
- `/resume` — Web resume
- `/contact` — Contact channels

## Project structure

```
src/
  app/                        Routes listed above
  components/                 Shared UI (Navbar, ProjectCard, DecisionCard,
                               ProductDecisionPipeline, TechnologyStack, etc.)
  data/projects.ts             All project / case-study content (source of truth)
  data/career.ts                Resume / career content (roles, skills, tech tools)
  types/project.ts              TypeScript shape for a project / case study
  lib/accent.ts                 Accent-color → Tailwind class mapping
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating project / case study content

All copy for the case studies (AI Evaluation Engine — AIEE, SignalOps AI,
Qcells HEMS, VPP & Smart Meter Gateway Platform, Regulatory Impact Agent,
HomeNet Assurance MVP, StreamOS Control Plane) lives in a single file:

```
src/data/projects.ts
```

Each entry is a `Project` object (shape defined in `src/types/project.ts`)
covering positioning, strategic context, product challenge, target users,
product strategy, workflow, AI system design, product modules, the product
architecture and decision pipeline, technology behind the product, key
decisions, MVP scope, measurement focus, risk distribution, roadmap, and the
product leadership takeaway. To add a new case study:

1. Add a new `Project` object to the `projects` array in `src/data/projects.ts`.
2. Add its `domainFilter` to `domainFilters` if it introduces a new domain.
3. The route `/projects/[slug]` and the `/projects` overview page pick it up
   automatically — no page code changes needed.

The Qcells HEMS, VPP & Smart Meter Gateway Platform case study (`qcells-hems-vpp-smgw`)
is the one exception: its content structure doesn't match the shared AI-product
template, so it has a dedicated static route at
`src/app/projects/qcells-hems-vpp-smgw/page.tsx`, and its slug is excluded from
`generateStaticParams` in `src/app/projects/[slug]/page.tsx` to avoid a
duplicate-route conflict at build time. Its `Project` object in
`src/data/projects.ts` still exists and is used for the homepage/projects-page
cards, the hero, and a few shared sections (workflow, decisions, roadmap,
measurement focus, tech stack).

The AIEE entry additionally uses optional fields (`logo`, `liveLabel`,
`availabilityNote`, `verifiedEvidence`, `contribution`, `ogImage`). Its
`verifiedEvidence` figures are observed automated-verification results taken
from the AIEE repository's own reports, not AI accuracy or business results;
re-verify them against those reports before changing them. Projects with an
empty `riskDistribution` skip the illustrative risk chart.

The **Measurement focus** section on each case study is a qualitative
framework describing what the system's output would be measured against
once in operation — it is not a set of achieved results, and no invented
target percentages should be added there.

## Technical walkthroughs

Individual project repositories are private. Technical walkthroughs are
available via the GitHub profile linked from the site
([github.com/YashawantParab](https://github.com/YashawantParab)) or on
request through the contact links on the site.

## Build & lint

```bash
npm run lint
npm run build
```

## Deploying on Vercel

1. Push this repository to GitHub.
2. In Vercel, "Add New Project" → import the repository.
3. Framework preset: **Next.js** (detected automatically).
4. Build command: `npm run build`. Output: default Next.js output.
5. No environment variables are required unless added later.
6. Deploy, then verify every route and CTA on the deployed URL.

Alternatively, from the CLI:

```bash
npx vercel
```

### Vercel project naming

Recommended Vercel project name: `yashawant-parab-portfolio`

Vercel project names should be lowercase and URL-safe. Use
`yashawant-parab-portfolio` as the Vercel project name.
