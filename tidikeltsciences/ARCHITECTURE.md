# Architecture — idrissciences.com

## Architectural Foundation
Guided by *Fundamentals of Software Architecture* (Richards & Ford):
- **Style (v1):** Single-Quantum Static Modular Frontend (React + Vite).
- **Style (v2+):** Client-Server Modular Monolith (React + Supabase PostgreSQL).
- **Driving Characteristics:** Simplicity & Feasibility, Maintainability (Modularity), Mobile Performance, and Localization/Accessibility readiness (EN / FR / AR).

## Version 1 Sitemap
- `/` — Homepage
- `/courses` — Courses & Subjects directory
- `/courses/:subjectSlug` — Subject page (Genetics active in v1)
- `/courses/:subjectSlug/:lessonSlug` — Individual lesson workspace
- `/td-tp` — TD & TP Resources hub
- `/about` — About & contact page

## Layers of Isolation
- `src/pages/` never imports raw data directly.
- All data reads go through `src/services/contentService.js`.
- In v1, `contentService.js` reads local files in `src/data/` shaped to match our future PostgreSQL tables (`subjects`, `chapters`, `lessons`, `resources`, `exercises`).
- In v2+, only `contentService.js` is updated to query Supabase.

## Hosting & Media Strategy
- **Code:** GitHub
- **Frontend Hosting:** Cloudflare Pages
- **Videos:** YouTube embeds (placeholder in v1)
- **PDFs:** `/public/samples/` in v1 -> Cloudflare R2 in v2+
