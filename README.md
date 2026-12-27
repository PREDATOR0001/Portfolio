# Aditya Kumar Gupta — Portfolio Website

Personal full-stack developer portfolio built as a fast, static Single Page Application (SPA) and hosted on Vercel.

**Live Site:** https://my-portfolio-spcae-007.vercel.app/  
**Repository:** https://github.com/PREDATOR0001/Portfolio  
**Hosting & Ops Details:** See [DEPLOYMENT.md](./DEPLOYMENT.md)

## Tech Stack
- **Frontend:** React 19, Vite 6, TypeScript 5.7
- **Styling & Motion:** Tailwind CSS 4, Framer Motion 12, Lucide React
- **Hosting:** Vercel (auto-deploys from `main`)
- **Backend / Database:** None (static portfolio data in `src/data/portfolio.ts`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Environment Variables (Optional)
Copy `.env.example` to `.env.local` if you want to enable optional integrations:
- `VITE_WEB3FORMS_ACCESS_KEY` — Web3Forms public access key (sends contact form submissions straight to your email; otherwise uses the built-in `mailto:` fallback)
- `VITE_CONTACT_ENDPOINT` — Optional custom contact endpoint (e.g., Formspree) or Web3Forms API URL override
- `VITE_UMAMI_WEBSITE_ID` — Umami Cloud analytics website ID
- `VITE_UMAMI_SCRIPT_URL` — Custom Umami script URL
- `VITE_SITE_URL`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL` — Optional URL overrides

## Documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Complete hosting, domain, Vercel project, routing, and redeploy reference
- [QA_DOCUMENTATION/PORTFOLIO_COMPLETE_UI_UX_AND_PERFORMANCE_UPGRADE.md](./QA_DOCUMENTATION/PORTFOLIO_COMPLETE_UI_UX_AND_PERFORMANCE_UPGRADE.md) — UI/UX, credentials, motion, and performance upgrade notes
