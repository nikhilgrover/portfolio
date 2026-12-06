# Nikhil Grover Portfolio — Agent Context & Engineering Rules

## Overview
**Personal Engineering Portfolio & Interactive Resume** (`github.com/nikhilgrover/portfolio`, live at `https://nikhil-grover-portfolio.web.app`). Built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS 4**, deployed on Firebase Hosting (`nikhil-grover-portfolio`). Features a filterable project showcase, interactive career timeline with PDF resume download, categorized tech arsenal, public `profile.json`, and an embedded CLI terminal modal (toggled via `` ` `` / `~`).

## Repository Map
- `src/data/projectsData.ts` — Single source of truth for all showcased projects (title, tagline, category, description, 4 architecture highlights, tech tags, 3 metrics, `githubUrl`, optional `liveUrl`). Automatically feeds both `ProjectsSection.tsx` and `TerminalModal.tsx`.
- `src/data/profileData.ts` — Bio, headline, career stats, and contact/social links.
- `src/data/resumeData.ts` — Chronological career history and education.
- `src/data/skillsData.ts` — Categorized technical skills matrix.
- `public/profile.json` — Public JSON profile endpoint (keep `featuredProjects` synced whenever adding projects to `projectsData.ts`).
- `public/Nikhil_Grover_Resume.pdf` — Downloadable official PDF resume.
- `src/components/` — `Navbar`, `Hero`, `ProjectsSection`, `ResumeSection`, `SkillsSection`, `ContactSection`, `Footer`, `TerminalModal`.

## Key Commands
- Dev server: `npm run dev`
- Build & typecheck: `npm run build` (`tsc && vite build`)
- Deploy to Firebase Hosting: `npm run deploy` (or `npm run firebase -- deploy --only hosting`)

## Architectural Rules & Gotchas
1. **Keep Data & Metadata in Sync:** Whenever adding or updating a project, update ALL FOUR places consistently:
   - `src/data/projectsData.ts` (and `categories` in `src/components/ProjectsSection.tsx` if introducing a new category)
   - `public/profile.json` (`featuredProjects`)
   - `src/data/skillsData.ts` (if noteworthy new stack capabilities apply)
   - `README.md` (Featured Engineering Showcase list)
2. **Consistent Card Format:** Every project entry should include a crisp tagline, 2–3 sentence technical description, exactly **4** concrete `architectureHighlights`, **7–8** `technologies`, and **3** compact `{ label, value }` `metrics`. Only set `liveUrl` when a live deployment actually exists.
3. **Verification Before Deploy:** Always validate `public/profile.json` as valid JSON and ensure `npm run build` (`tsc && vite build`) passes with zero errors before deploying or pushing.
