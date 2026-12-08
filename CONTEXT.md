# CodeBreakers GCEK Website Context

## Product

Public website for **CodeBreakers**, the official coding and technology club of the Department of Computer Science and Engineering at Government College of Engineering, Kalahandi (GCEK), Bhawanipatna, Odisha.

Member authentication, internal workspace, and dashboard workflows live in the external portal (`https://apps.cbgcek.dev/login`). Flagship hackathon registration lives at `https://hackverse.cbgcek.dev`, and club blogs live at `https://blogs.cbgcek.dev/`.

## Pages

- `/` — Home: Prism hero with 3D CodeBreakers mark, marquee, stats, 8 technical domains, interactive domain console, flagship events, 6-step learning path, testimonials, executive council preview, FAQs, and external portal CTA.
- `/about-us` — Club history (Est. 2017, formally named 2019, registered 2025), milestone timeline, guiding minds (`officialIncharges`), and core objectives.
- `/events` — Events directory with category filters and HackVerse'26 spotlight.
- `/events/[slug]` — Individual event pages (`hackverse`, `sessions`, `9-lock-challenges`, `codechef`, `ideathon`) with specifications, tracks, photo archives, and share/portal actions.
- `/developers` — Full directory with sub-navigation to `/developers/leads`, `/developers/devs`, and `/developers/alumni`, each with interactive profile sheets.
- `/contact` — Official emails, campus address, embedded GCEK map, social channels, and quick membership info.
- `/privacy` and `/terms` — Official CodeBreakers Privacy Policy and Constitution & Terms.

## Stack

- Next.js 16 App Router, React 19, strict TypeScript
- SCSS Modules and shared CSS variables (`src/styles/colors.scss`, `src/styles/mixins/`)
- Hanken Grotesk (body), JetBrains Mono (labels/metadata), Handjet (display type)
- Client-side `⌘K` Command Console (`src/components/atlas/CommandConsole.tsx`)
- Static/in-repo data modules in `src/data/` and public assets in `public/`
