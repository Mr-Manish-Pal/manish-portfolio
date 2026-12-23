# Manish Pal — Embedded Hardware & Firmware

A personal portfolio for **Manish Pal**, an Electronics and Communication Engineering student focused on embedded systems, firmware, IoT, and hardware debugging.

The site presents project work, electronics experience, education, skills, awards, and workshops. Project status and outcomes are labelled directly.

- **Portfolio:** [mr-manish-pal.github.io/portfolio](https://mr-manish-pal.github.io/portfolio/)
- **GitHub:** [@Mr-Manish-Pal](https://github.com/Mr-Manish-Pal)

## Highlights

- Burgundy and white palette with Anton display type, Space Grotesk body type, and JetBrains Mono metadata.
- A hero portrait with campus and hardware views. Three.js loads only when the hardware view is selected and pauses off-screen and in hidden tabs; reduced motion and a CSS fallback are supported.
- Server-rendered HTML generated at build time so page content and metadata are present before client-side JavaScript runs.
- Filterable, expandable project rows with problem, build, status, outcome, and implementation details.
- Education, electronics and internship experience, IEEE paper, awards, and workshops.
- Keyboard-visible focus, reduced-motion support, responsive navigation, and restrained hover and reveal motion.
- Open Graph/social metadata, JSON-LD, an updated social preview, favicon set, web manifest, sitemap, and robots file.
- Open Graph/social metadata, JSON-LD, a branded social preview, favicon set, web manifest, sitemap, and robots file.

## Tech stack

- React and TypeScript
- Three.js (dynamically loaded for the hero board scene)
- Vite
- Custom responsive CSS
- Lucide icons

## Run locally

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and start

```bash
git clone https://github.com/Mr-Manish-Pal/manish-portfolio.git
cd manish-portfolio
npm install
npm run dev
```

Vite prints the local development URL. To set a production metadata URL, copy `.env.example` to `.env.local` and set `VITE_SITE_URL`.

## Build and preview

```bash
npm run build
npm run preview
```

The build type-checks the application, creates the optimized Vite bundle in `dist/`, then server-renders the portfolio into `dist/index.html`. It also generates `sitemap.xml` and `robots.txt`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check, build, and pre-render the site |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Deploy to Vercel

1. Import the repository into Vercel and keep the Vite framework preset.
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` is used automatically to generate the production canonical URL, Open Graph URL, sitemap, and robots file. If that variable is unavailable, set `VITE_SITE_URL` to the actual HTTPS production domain (for example, `https://your-project.vercel.app`).
4. Deploy. Check the deployed page source for rendered portfolio content and verify `/sitemap.xml`, `/robots.txt`, and `/site.webmanifest`.

For local production-domain metadata, set `VITE_SITE_URL` in `.env.local`. Do not commit `.env.local`.

## Content and placeholders

Portfolio data lives in [`src/data/content.ts`](./src/data/content.ts); layout and interactions live in [`src/App.tsx`](./src/App.tsx). Update those files to change project status, technology tags, experience, skills, links, or profile copy.

Review the remaining confirmation items before announcing the site:

- The resume PDF is available at `public/resume/Manish_Pal_Resume.pdf`; the download action points to that file.
- Add actual results, demos, links, hardware details, certificate issuers/dates, and workshop or achievement details only when confirmed.
- Set `VITE_SITE_URL` to the production Vercel domain only if Vercel’s production URL variable is not available.

Project statuses and outcomes are stated conservatively; update them only after validation.

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── og-image.png        # 1200 × 630 share card
│   ├── og-image.svg
│   ├── resume/
│   │   └── Manish_Pal_Resume.pdf
│   └── site.webmanifest
├── scripts/
│   └── prerender.mjs       # Generates static HTML and deployment-aware SEO files
├── src/
│   ├── data/content.ts     # Profile, skills, projects, and journey content
│   ├── App.tsx             # Semantic sections, project filters, and interactions
│   ├── components/
│   │   └── HardwareScene.tsx
│   ├── assets/             # Portfolio portraits and static artwork
│   ├── App.css             # Design tokens, components, motion, and breakpoints
│   ├── entry-server.tsx    # React server-rendering entry point
│   ├── index.css           # Root styles
│   └── main.tsx            # Client hydration entry point
├── index.html              # SEO metadata and rendered app insertion point
├── .env.example            # Optional public site URL
└── package.json            # Dependencies and npm scripts
```
