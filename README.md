# Bindu Mahendra Nadipineni — Developer Portfolio

A single-page developer portfolio built with React 18, Vite, Tailwind CSS, Framer Motion, and `lucide-react`.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production and preview locally:
   ```bash
   npm run build
   npm run preview
   ```

## Editing Content

All portfolio copy, identity details, skills, experience, projects, achievements, and education live in a single file:

- `src/data/content.js`

### Optional Assets in `public/`

The Vite configuration automatically detects optional files in `public/` at build/dev start without generating 404 errors when absent:

- `public/resume.pdf` — Enables direct PDF download from the **Resume** and **Download resume** buttons. When absent, those buttons open an accessible resume summary modal.
- `public/profile.jpg` — Replaces the **MN** monogram card in the hero section with your portrait.
- `public/projects/<slug>.png` (or `.jpg`, `.webp`) — Replaces the generated SVG/CSS cover for a featured project. Matching slugs:
  - `campus-placement-drive-management-system`
  - `crowdsourced-data-privacy-analyzer`
  - `web-controlled-autonomous-delivery-robot`

> After adding or removing files in `public/`, restart `npm run dev` or re-run `npm run build` so the asset manifest updates.

## Contact Form Configuration

Copy `.env.example` to `.env.local` and configure either **Formspree** or **EmailJS**:

- **Formspree**: set `VITE_FORMSPREE_ID`
- **EmailJS**: set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`

If no environment keys are set, submitting the validated form automatically falls back to `mailto:bindumahendra9966@gmail.com`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`npm run build`, output directory `dist`).
4. Add your optional `VITE_FORMSPREE_ID` or `VITE_EMAILJS_*` environment variables in Vercel Project Settings if using a form backend.
5. Deploy. `vercel.json` is included for clean routing.
