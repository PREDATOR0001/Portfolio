# Portfolio Website — Deployment & Hosting Reference

Last updated: 2026-12-27

## 1. Live URLs
- **Primary Production URL:** https://my-portfolio-spcae-007.vercel.app/
- **Default Vercel Alias:** https://portfolio-olive-iota-15.vercel.app
- **Project Alias:** https://portfolio-aditya-aa84.vercel.app
- **Branch Alias (`main`):** https://portfolio-git-main-aditya-aa84.vercel.app
- **Custom Domain:** `my-portfolio-spcae-007.vercel.app` (verified and attached to project)

## 2. Architecture & Stack
- **Type:** Pure static Single Page Application (SPA)
- **Frontend:** React 19, Vite 6, TypeScript 5.7, Tailwind CSS 4, Framer Motion 12, Lucide React
- **Backend:** None
- **Database:** None
- **Content Source:** Static data in `src/data/portfolio.ts`
- **Static Assets:** `public/` (`resume.pdf`, `og-card.png`, `og-card.svg`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `projects/*`)
- **SPA Routing:** `vercel.json` rewrites `/(.*)` → `/index.html` (static files in `public/` and `dist/` are matched before the rewrite, so both `/projects/:slug` pages and `/projects/*.jpg` images serve with `200 OK`)
- **Note:** Backends and databases described in project case studies (RozgaarAdda, Mentor Connect, Token Hub, etc.) belong to their separate repositories and deployments, not this portfolio repository.

## 3. Source Control (GitHub)
- **Repository:** https://github.com/PREDATOR0001/Portfolio
- **Clone URL:** https://github.com/PREDATOR0001/Portfolio.git
- **Local Workspace:** `E:\project\Portfolio`
- **Production Branch:** `main` (tracks `origin/main`)
- **Ignored via `.gitignore`:** `node_modules/`, `dist/`, `dist-ssr/`, `*.local`, `.env`, `.env.local`, `.env.*.local` (keeps `.env.example`)

### Commit History
- `81095b2` — `Update SEO and Open Graph URLs to primary domain` (live production commit before adding these docs)
- `5b307f7` — `Fix SPA rewrite for /projects/:slug and set production SEO URLs`
- `f13f41c` — `Initial commit: portfolio website`

## 4. Hosting (Vercel)
- **Platform:** Vercel (Hobby plan)
- **Account:** `predator0001` (`adi46528@gmail.com`)
- **Team:** `Aditya` (slug: `aditya-aa84`, ID: `team_N2AN9uCNz6RJeLlrbWMWSOOo`)
- **Project Name:** `portfolio`
- **Project ID:** `prj_yzo7ipwlFD0Ztrw2SwPk1iPcLGMq`
- **Project Dashboard:** https://vercel.com/aditya-aa84/portfolio
- **Framework Preset:** `vite`
- **Build Command:** `tsc -b && vite build`
- **Output Directory:** `dist`
- **Node.js Version:** `26.x`
- **Default Region:** `iad1` (Washington, D.C., USA East)
- **Auto-Deploy:** Enabled via GitHub → Vercel integration
  - Push to `main` → automatic **Production** deployment
  - Push to non-`main` branches / PRs → automatic **Preview** deployment

### Key Production Deployments
| Deployment ID | Commit | State | Notes |
|---|---|---|---|
| `dpl_E4FSThFQHhkzFhowZ3tUU8LxS29S` | `3ebb71f` | `READY` | Live redeploy with `VITE_WEB3FORMS_ACCESS_KEY` active — [Inspector](https://vercel.com/aditya-aa84/portfolio/E4FSThFQHhkzFhowZ3tUU8LxS29S) |
| `dpl_FUFm1fjwG9AN4KVAXbu2VKYG6Ynr` | `81095b2` | `READY` | Primary domain SEO/OG URLs update — [Inspector](https://vercel.com/aditya-aa84/portfolio/FUFm1fjwG9AN4KVAXbu2VKYG6Ynr) |
| `dpl_7usQtLHmbB117YFa9z36EsVaXLij` | `5b307f7` | `READY` | SPA rewrite fix (`/(.*)` → `/index.html`) — [Inspector](https://vercel.com/aditya-aa84/portfolio/7usQtLHmbB117YFa9z36EsVaXLij) |
| `dpl_4vtmhntMn76yChkjwfQuP4aDRWpo` | `f13f41c` | `READY` | Initial production deployment — [Inspector](https://vercel.com/aditya-aa84/portfolio/4vtmhntMn76yChkjwfQuP4aDRWpo) |

## 5. SEO & Social Metadata
Configured to point to `https://my-portfolio-spcae-007.vercel.app`:
- `index.html` (`og:url`, `og:image`, `twitter:image`)
- `public/robots.txt` (`Sitemap:`)
- `public/sitemap.xml` (home + all 8 `/projects/:slug` pages)

## 6. Verified Live Routes (`200 OK`)
| Route | Status | Content-Type |
|---|---|---|
| `/` | `200` | `text/html; charset=utf-8` |
| `/projects/rozgaaradda` | `200` | `text/html; charset=utf-8` |
| `/projects/rozgaaradda.jpg` | `200` | `image/jpeg` |
| `/sitemap.xml` | `200` | `application/xml` |
| `/robots.txt` | `200` | `text/plain; charset=utf-8` |
| `/og-card.png` | `200` | `image/png` |
| `/resume.pdf` | `200` | `application/pdf` |

## 7. Security & Protection Settings
- **Password Protection:** Disabled
- **Trusted IPs:** Disabled
- **SSO Protection (Vercel Authentication):** Enabled (`all_except_custom_domains`; primary domain `https://my-portfolio-spcae-007.vercel.app/` serves publicly with `200 OK`)
- **Secrets in Repository:** None committed

## 8. Environment Variables & Optional Integrations
See `.env.example` for supported keys:

| Variable | Purpose | Current State |
|---|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms public access key for contact form delivery (`https://api.web3forms.com/submit`) | **Configured** (`Config` / `plain`, Production & Preview) |
| `VITE_CONTACT_ENDPOINT` | Custom contact form endpoint (e.g., Formspree, or overrides Web3Forms URL) | Not set |
| `VITE_UMAMI_WEBSITE_ID` | Umami Cloud analytics website ID | Not set (disabled) |
| `VITE_UMAMI_SCRIPT_URL` | Custom Umami script URL | Defaults to `https://cloud.umami.is/script.js` |
| `VITE_SITE_URL` | Production URL override | Optional / not set |
| `VITE_GITHUB_URL` | GitHub profile URL override | Defaults to `https://github.com/PREDATOR0001` |
| `VITE_LINKEDIN_URL` | LinkedIn profile URL override | Defaults to `https://www.linkedin.com/in/aditya-kumar--gupta/` |

- **Vercel Web Analytics:** Enabled (`@vercel/analytics/react` mounted in `src/main.tsx`)
- **Log Drains / Error Monitoring:** None configured
- **Runtime Errors:** `0`

## 9. How to Update & Redeploy
1. Edit files locally in `E:\project\Portfolio`
2. Verify build:
   ```bash
   npm run build
   ```
3. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```
4. Vercel automatically builds and deploys to https://my-portfolio-spcae-007.vercel.app/.

## 10. Optional Future Upgrades
- [ ] Rename `my-portfolio-spcae-007.vercel.app` (if `spcae` was unintentional) or connect a custom domain, then update URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and this doc
- [x] Configure `VITE_WEB3FORMS_ACCESS_KEY` on Vercel for live contact form delivery
- [x] Enable Vercel Web Analytics (`@vercel/analytics/react`)
- [ ] Add a backend/database (e.g., Vercel Functions + Neon Postgres) only if dynamic CMS or inquiry storage is needed
