# Viraj Vaghasia — portfolio

Personal portfolio built with Next.js, React, TypeScript and self-hosted fonts. The home page introduces the work; `/work/[slug]` holds the technical case studies and historical evaluation figures.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Nothing is deployed by these commands.

## Checks

```sh
npm test
npm run typecheck
npm run build
npm run check:links
```

`npm run verify` runs all four. External link checks use the network; LinkedIn and publication hosts may reject automated requests. A production build does not depend on those external hosts.

## Edit the portfolio

- `app/page.tsx`: home page layout.
- `app/site.css`: shared visual design and case-study layout.
- `content/site.ts`: profile, experience, education and publications.
- `content/work/index.ts`: ordered project registry, used by the home page and case-study routes.
- `content/work/<slug>.ts`: project content. Employer experience, measured projects and unreleased project overviews use layouts suited to their content. Register new entries in `index.ts`.
- `public/Viraj_Vaghasia_Resume.pdf`: the public resume copy. The editable resume belongs in the Job Search workspace. Run `python3 "../Job Search/scripts/resume/build_resume.py"` to rebuild from that source and sync both local PDFs.

Keep project claims tied to their sources and date measured figures. A private repository should have project notes without a public Source link until it is released.

## Project connections

| Project | Portfolio page | Source |
| --- | --- | --- |
| SQLAlchemy Upgrade Agent | `/work/sqlalchemy-upgrade-agent` | [GitHub](https://github.com/virajvaghasia/sqlalchemy-upgrade-agent) · [Demo](https://virajvaghasia--sqlalchemy-upgrade-agent.modal.run) |
| Financial platforms at Decimal Point Analytics | `/work/decimal-point-analytics` | Employer projects; source private |
| Purelane | `/work/purelane` | [GitHub](https://github.com/virajvaghasia/purelane) · [Demo](https://purelane.duckdns.org) |
| Geological literature pipeline | `/work/geochem-pipeline` | Private lab repository |
| Dance With AI | `/work/dance-with-ai` | [Published paper](https://www.irjet.net/archives/V9/i4/IRJET-V9I4333.pdf) |

The portfolio features SQLAlchemy Upgrade Agent, geochem acquisition, Purelane and Decimal Point Analytics. LLM Inference Gateway is intentionally excluded. Interview preparation, job applications, archived project drafts and private coursework are not portfolio entries.

## Editorial workflow

The original visual design is retained. The home page keeps current projects first and earlier employer work below them; case studies carry the technical depth. GeoChem figures share `content/work/geochem-snapshot.json`, including their export and verification dates. Keep model-selected candidates distinct from expert-reviewed results.

The current resume review and reusable profile wording live in the Job Search workspace: `notes/resume-portfolio-review-2026-11-16.md` and `notes/current-profile-copy.md`. Mentoring belongs in the portfolio; product ownership takes priority on the resume.

## Workspace boundaries

- This repository: the public portfolio and its content.
- `../Job Search/`: applications, resume editing, LinkedIn drafts and outreach records.
- `../interview-prep-2027/`: interview preparation.
- `../sqlalchemy-upgrade-agent/`, `../purelane/`: project implementations.

During the 2026-11-16 cleanup, the old local `job-search-2027/` directory was preserved at `../Job Search/data/archive/2026-11/portfolio-job-search-2027/`. Unused starter components, hooks, utilities and placeholder images were preserved at `../portfolio-cleanup-backup-2026-11-16/`. These archives are outside the public repository. Existing local design notes remain ignored.
