# Ganpat Rai — Portfolio

A responsive, multi-page portfolio built with React 19, Vite 8, Tailwind CSS 3, React Router DOM 7, Motion, and Lucide React. Uses a dark-first **Premium Futuristic Minimalism** design system.

## Features

- **Routed pages:** Home, About, Projects, Project Details, Skills, Experience, Contact, and a custom 404
- **Project showcase:** 10 projects with category filters, real screenshots, technology badges, live demo and GitHub links
- **Dark / Light theme:** system preference detection, `localStorage` persistence, no first-paint flash
- **Contact form:** Formspree integration with loading, success, and error states
- **Copy-to-clipboard email** and social links (LinkedIn, GitHub)

## Tech Stack

React 19 · Vite 8 · React Router DOM 7 · Tailwind CSS 3 · Motion · Lucide React · ESLint 9 · Space Grotesk + Inter + JetBrains Mono

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## Project Structure

```text
src/
├── main.jsx                  # BrowserRouter entry
├── App.jsx                   # Route definitions
├── index.css                 # Design-system utilities & base styles
├── styles/tokens.css         # Color, typography, spacing tokens
├── data/                     # Content separated from UI
│   ├── site.js               # Profile, socials, nav, contact config
│   ├── portfolio.js          # About copy & project filters
│   ├── projects.js           # All projects & slug lookup
│   ├── skills.js             # Skills & categories
│   └── experience.js         # Experience, education, achievements
├── hooks/                    # useTheme, useClipboard, usePageMeta
├── lib/motion.js             # Shared Motion variants (all reduced-motion aware)
├── components/
│   ├── design-system/        # Button, Badge, Container, SectionHeading, GlassPanel, ProjectCard, SkillCard, SocialLinks
│   ├── layout/               # Layout, Navbar, Footer, AmbientBackground, ScrollProgress
│   ├── sections/             # Reusable home & gallery sections, ContactForm
│   └── ui/                   # PageHeader, EmptyState, ResumeButton, Reveal, TextReveal, Stagger, ImageZoom, Chip, ThemeToggle
└── pages/                    # Home, About, Projects, ProjectDetails, Skills, Experience, Contact, NotFound
```

## Design System

Direction: **Premium Futuristic Minimalism** (dark-first). Tokens live in `src/styles/tokens.css` and are exposed through `tailwind.config.js`.

| Token | Dark value | Tailwind |
| --- | --- | --- |
| Background | `#08090D` | `bg-canvas` |
| Surface | `#11131B` | `bg-surface` |
| Primary accent | `#8B5CF6` | `text-primary`, `bg-primary` |
| Secondary accent | `#22D3EE` | `text-secondary`, `bg-secondary` |
| Primary text | `#FFFFFF` | `text-ink` |
| Secondary text | `#9CA3AF` | `text-muted` |

Typography: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (technical details). Components are exported from `src/components/design-system/index.js`.

## Animations

Motion for React powers all interaction and entrance animations through reusable primitives in `src/lib/motion.js` and `src/components/ui/` (`TextReveal`, `Stagger`, `StaggerItem`, `ImageZoom`, `Reveal`):

- **Hero:** masked word-by-word text reveal and staggered intro elements.
- **Scroll entrances:** `Reveal` / `SectionHeading` / `Stagger` with `viewport={{ once: true }}` — no replay on scroll-up.
- **Project cards & images:** staggered grid entrance, subtle hover lift, GPU-composited image zoom, and layout transitions on filter changes.
- **Buttons & skill cards:** small hover lift/tap feedback and a hairline accent sweep.
- **Navigation:** gliding active underline, cross-route fade, and animated mobile drawer.
- **Background:** two slow, low-opacity gradient orbs and three small floating accents; the technical grid is static.

Animations use `transform` and `opacity` only. `MotionConfig reducedMotion="user"` plus `useReducedMotion()` in every animated component and a CSS `prefers-reduced-motion` fallback disable motion when requested. No GSAP or Three.js is used.

## Configuration

- **Contact form:** set `VITE_FORMSPREE_ID` in `.env` (see `.env.example`) to override the default ID in `src/data/site.js`.
- **Resume:** `public/Resumee.pdf` is served at `/Resumee.pdf` and wired via `resume` in `src/data/site.js` to the Download Resume button on the Home page. Set `resume: null` to hide the button.
- **Experience / Education / Achievements:** `src/data/experience.js` contains empty arrays until verified entries are provided; the Experience and About pages show honest empty states instead of placeholder content.
- **Project detail sections:** optional fields (`problem`, `solution`, `features`, `architecture`, `challenges`, `screenshots`) in `src/data/projects.js` render only when populated with real content.
- **Profile photo & project screenshots:** `public/images/`. Add `image: '/images/your-file.png'` to a project to show a real screenshot.
- **Per-route SEO:** `src/hooks/usePageMeta.js` updates `document.title` and the meta description from existing page content on route changes; `index.html` holds the static defaults crawlers see.
- **Social sharing:** set an absolute `og:image` URL in `index.html` for your deployed domain.

## Deployment

Build with `npm run build` and deploy `dist/` to any static host. SPA rewrite rules are included for Vercel (`vercel.json`) and Netlify (`public/_redirects`) so direct visits to routed URLs work. GitHub Pages requires a 404.html SPA fallback or hash-based routing.
