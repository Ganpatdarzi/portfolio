# Ganpat Rai — Portfolio

A responsive, single-page personal portfolio built with React 19, Vite, and Tailwind CSS. Features a dark/light theme, filterable project showcase, skills progress bars, copy-to-clipboard email, and a working contact form.

## Features

- **Hero** with profile photo, social links (email, LinkedIn, GitHub), and smooth-scroll CTAs
- **About & Skills** sections with animated proficiency bars
- **Projects** filterable by type (`All`, `Web App`, `Mobile App`, `Backend`) with live demo and source links
- **Dark / Light mode** with system preference detection and `localStorage` persistence
- **Mobile navigation** drawer with theme switcher
- **Contact form** powered by Formspree with loading and success/error feedback

## Tech Stack

React 19 · Vite 8 · Tailwind CSS 3 · ESLint 9 · JetBrains Mono

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## Configuration

- **Contact form:** set `VITE_FORMSPREE_ID` in a `.env` file to your own Formspree form ID (falls back to the default ID in `src/Portfolio.jsx`).
- **Profile photo:** replace `public/images/profile.jpg` (keep it small and compressed for fast loading).
- **Favicon:** replace `public/favicon.svg`.
- **Content:** personal details, skills, and projects live in `src/Portfolio.jsx`.

## Deployment

Build with `npm run build` and deploy the `dist/` directory to any static host (Netlify, Vercel, GitHub Pages). Remember to set `VITE_FORMSPREE_ID` in the host's environment variables.
