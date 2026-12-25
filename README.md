# Upanta Baidya — Personal Portfolio

A minimal, responsive personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **Recharts**, and **`next-themes`**. Configured for static export and automatic deployment to **GitHub Pages**.

**Live URL (once deployed):** `https://ubturja.github.io/Portfolio/`

---

## Features

- **Responsive Navbar & Command Palette (`Ctrl/⌘ + K`)** — Quick jump across sections, projects, blogs, theme toggle, resume download, and email copy.
- **System-Default Dark / Light Mode** — Minimal monochrome palette with subtle teal/emerald accents.
- **Sticky Hero Sidebar** — Profile photo, designation, availability status, one-click PDF resume download & preview, and social links (GitHub, LinkedIn, Instagram, WhatsApp, Email).
- **About Me & Publication** — Programming journey (Competitive Programming → AI/ML → Robot Learning), hobbies, and peer-reviewed *FedAuthentiChain* publication (DOI link).
- **Graphical Skills Section** — Interactive **Recharts Radar Chart** + categorized animated proficiency bars sourced from CV and GitHub.
- **Education, Experience, Leadership & Awards** — BSc CS (Hons) at INTI International University, MTS Innovation internship, leadership roles, honours, and languages.
- **Projects (`/projects/[slug]`)** — 6 filterable project cards with bespoke SVG artwork and dedicated detail pages covering tech stack, description, GitHub repo, highlights, challenges, and future plans:
  - *MedMarket* (Decentralized Federated Learning Marketplace)
  - *Two-Robot Cooperative Transport* (`cooperative_transport_sim`)
  - *Multimodal Skin-Lesion AI* (`Detect-Skin-Cancer`)
  - *AgriSight*, *AirFlow*, and *FarmMate*
- **Video Resume Placeholder** — Ready for a ≤ 2-minute video embed with interactive timestamped chapters.
- **Interactive Lab (Unique Section)**
  - *Now / Roadmap* + interactive **Mini Terminal** (`help`, `whoami`, `now`, `skills`, `projects`, `pub`, `hobbies`, `contact`, `clear`)
  - **GitHub Activity Bento** (live public API fetch with cached fallback)
  - **Interactive Architecture Walkthrough** + *Uses & Workspace Setup* grid
- **Blog (`/blog/[slug]`)** — Two structured story layouts with dedicated reader views.
- **Contact Section** — Direct Email, Phone-only, WhatsApp (`wa.me`), copy-to-clipboard actions, and a static-friendly quick email form.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: 'export'`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Theme:** `next-themes`

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── public/
│   ├── .nojekyll                  # Prevents Jekyll from ignoring _next/
│   ├── images/profile.jpeg        # Profile photo
│   └── resume/Upanta_Baidya_CV.pdf
├── src/
│   ├── app/
│   │   ├── page.tsx               # Main portfolio page
│   │   ├── layout.tsx             # Root layout, fonts, theme provider
│   │   ├── globals.css            # Design tokens & utility styles
│   │   ├── projects/[slug]/       # Dedicated project detail pages
│   │   └── blog/[slug]/           # Dedicated blog reader pages
│   ├── components/                # UI & section components
│   ├── data/
│   │   ├── portfolio.ts           # Profile, skills, CV, video chapters, setup
│   │   ├── projects.ts            # Project cards & detail page content
│   │   └── blogs.ts               # Blog posts & reader content
│   └── lib/utils.ts               # Helpers including basePath resolution
├── next.config.ts                 # Static export & basePath: '/Portfolio'
└── package.json
```

---

## Getting Started Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.  
*(Note: `basePath: '/Portfolio'` only applies during `npm run build`, so local development runs cleanly at `/`.)*

### Production Build (Static Export)

```bash
npm run build
```

Generates the static site inside `./out`.

---

## Updating Content

- **Profile, skills, CV, video resume chapters, desk setup:** edit `src/data/portfolio.ts`
- **Projects:** edit `src/data/projects.ts`
- **Blog stories:** edit `src/data/blogs.ts`
- **Photo / Resume PDF:** replace `public/images/profile.jpeg` or `public/resume/Upanta_Baidya_CV.pdf`

---

## Deployment (GitHub Pages)

This repo includes `.github/workflows/deploy.yml` for automatic deployment:

1. Push to the `main` branch of `https://github.com/ubturja/Portfolio`.
2. In GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds `./out` and publishes it to `https://ubturja.github.io/Portfolio/`.

---

## Contact

- **Email:** ubturja03@gmail.com
- **Phone:** +880 1703 874475
- **WhatsApp:** +880 1895-675801
- **GitHub:** [@ubturja](https://github.com/ubturja)
- **LinkedIn:** [linkedin.com/in/upantabaidya](https://www.linkedin.com/in/upantabaidya)
- **Instagram (Photography):** [@__tuwurjo__](https://www.instagram.com/__tuwurjo__/)
