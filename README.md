# Sukoon Health — Frontend

Marketing and content website for [Sukoon Health](https://sukoonhealth.com/), a premium mental health institution in India. The site covers psychiatric care, rehabilitation services, facility pages, blogs, disorders, and appointment booking.

---

## Tech Stack

### Core

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | [Gatsby](https://www.gatsbyjs.com/) | 5.x |
| UI library | [React](https://react.dev/) | 18.x |
| Language | JavaScript (ES6+) | — |
| Node.js | 18+ (Netlify build) / 19.x (local) | — |

### Styling

| Tool | Purpose |
|------|---------|
| [styled-components](https://styled-components.com/) | Component-level CSS-in-JS |
| [Sass](https://sass-lang.com/) | Global styles and SCSS modules |
| `gatsby-plugin-styled-components` | SSR support for styled-components |
| `gatsby-plugin-sass` | Sass compilation |

### CMS & Data

| Service | Package / Integration | Purpose |
|---------|----------------------|---------|
| [Strapi](https://strapi.io/) | `gatsby-source-strapi` | Headless CMS for blogs, disorders, services, SEO, FAQs, redirects, team members |
| Strapi API | Hosted on Render | `https://sukoon-backend-tr0r.onrender.com/` |

**Strapi content types:** blog, post, team-member, disorder, disorder-location, service, service-category, seo, faq, redirect

### Images & Media

| Service | Package | Purpose |
|---------|---------|---------|
| [Cloudinary](https://cloudinary.com/) | `cloudinary` SDK + custom utilities | CDN image hosting, optimization, transformations |
| Gatsby Image | `gatsby-plugin-image`, `gatsby-plugin-sharp` | Local image processing (legacy / fallback) |

### Hosting & Deployment

| Service | Purpose |
|---------|---------|
| [Netlify](https://www.netlify.com/) | Static site hosting, CI/CD, server-level redirects |
| Render | Strapi backend hosting |

### SEO & Analytics

| Tool | Integration |
|------|-------------|
| `gatsby-plugin-advanced-sitemap` | Multi-sitemap generation (pages + blog posts) |
| `gatsby-plugin-robots-txt` | Search engine crawling rules |
| Google Tag Manager | `GTM-WTXZLJ8` (via `gatsby-browser.js`) |
| Microsoft Clarity | Session recording / heatmaps (via `gatsby-browser.js`) |
| Custom `SEO` component | Per-page meta tags from Strapi |

### Forms & CRM

| Service | Integration |
|---------|-------------|
| [LeadSquared](https://www.leadsquared.com/) | Lead capture for appointment and contact forms (`src/utils/leadsquared.js`) |

### UI Libraries & Components

| Package | Use case |
|---------|----------|
| `react-slick` / `slick-carousel` | Carousels |
| `react-multi-carousel` | Multi-item carousels |
| `react-elastic-carousel` | Elastic carousels |
| `react-accessible-accordion` | FAQ accordions |
| `react-modal` | Modal dialogs |
| `react-datepicker` | Date selection |
| `react-phone-number-input` | Phone input with country codes |
| `react-select` | Dropdown selects |
| `react-share` | Social sharing buttons |
| `react-responsive` | Responsive breakpoints |
| `interweave` | Safe HTML rendering from CMS content |

### Code Quality

| Tool | Purpose |
|------|---------|
| [DeepSource](https://deepsource.com/) | Static analysis (JavaScript / React) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Build Time (Gatsby)                  │
│  Strapi API ──► gatsby-source-strapi ──► GraphQL       │
│  src/images/ ──► gatsby-source-filesystem               │
│  redirects.json ──► gatsby-node.js ──► public/_redirects│
└──────────────────────────┬──────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Static Output (public/)                │
│  Pre-rendered HTML/JS/CSS served by Netlify CDN          │
└──────────────────────────┬──────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Runtime (Browser)                      │
│  Cloudinary CDN (images) │ LeadSquared (forms)          │
│  GTM + Clarity (analytics)                               │
└─────────────────────────────────────────────────────────┘
```

### Project Structure

```
sukoon/
├── gatsby-config.js        # Plugins, Strapi source, site metadata
├── gatsby-node.js          # Page creation, redirects, GraphQL schema
├── gatsby-browser.js       # Client-side hooks, GTM, Clarity, route redirects
├── gatsby-ssr.js           # SSR hooks, font preloading, GTM noscript
├── redirects.json          # 301 redirect definitions
├── netlify.toml            # Netlify build config and headers
├── scripts/                # Build and maintenance scripts
│   ├── check-strapi.js     # Pre-build Strapi health check
│   ├── upload-to-cloudinary.js
│   ├── sync-redirects-to-netlify.js
│   └── sync-strapi-redirects.js
└── src/
    ├── pages/              # File-based routes (Gatsby pages)
    ├── components/         # Reusable UI components
    ├── newDesignComponents/ # Newer design system components
    ├── layouts/            # Shared page layout (header, footer)
    ├── styles/             # Global styles and variables
    ├── images/             # Local image assets
    ├── utils/              # Helpers (Cloudinary, LeadSquared, etc.)
    └── api/                # Client-side Strapi API helpers
```

### Key Routes

| Route pattern | Description |
|---------------|-------------|
| `/` | Homepage |
| `/blog/:slug/` | Blog articles |
| `/video/:slug/` | Knowledge centre videos |
| `/disorders/:disorder/` | Disorder detail pages (CMS-driven) |
| `/services/:service/` | Service detail pages (CMS-driven) |
| `/psychiatric-hospital-in-*/` | Location-specific facility pages |
| `/get-in-touch/` | Contact form |
| `/our-doctors/` | Team members |

---

## Getting Started

### Prerequisites

- Node.js 18+ (18 recommended for parity with Netlify builds)
- npm

### Install & Run

```bash
npm install --legacy-peer-deps
cp .env.example .env   # then fill in credentials
npm run develop        # http://localhost:8000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run develop` | Start local dev server |
| `npm run build` | Production build (runs Strapi health check first) |
| `npm run serve` | Serve production build locally |
| `npm run clean` | Clear Gatsby cache |
| `npm run upload-images` | Upload local images to Cloudinary |
| `npm run sync-redirects` | Sync `redirects.json` to `netlify.toml` |

### Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description |
|----------|-------------|
| `STRAPI_API_URL` | Strapi backend URL |
| `STRAPI_ACCESS_TOKEN` / `STRAPI_TOKEN` | Strapi API token |
| `GATSBY_STRAPI_API_URL` | Strapi URL exposed to browser |
| `STRAPI_DISABLE` | Set to `true` to skip Strapi during build |
| `GATSBY_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_*` | Cloudinary credentials (upload script only) |
| `GATSBY_LSQ_HOST` / `GATSBY_LSQ_LEAD_UPDATE_BEHAVIOR` | Public LeadSquared settings only |

Keep credentials in ignored local environment files or the hosting provider's
private environment settings. Gatsby exposes `GATSBY_` variables to visitors.
Use `STRAPI_ACCESS_TOKEN` for builds and Gatsby Functions. Deploy the
`/api/disorder-content` function alongside the static site for menu and page
refreshes. Never configure browser-prefixed Strapi or LeadSquared credentials.

---

## Documentation

| Guide | Description |
|-------|-------------|
| [NETLIFY_DEPLOYMENT.md](./NETLIFY_DEPLOYMENT.md) | Deploy to Netlify, build settings, troubleshooting |
| [CLOUDINARY_SETUP.md](./CLOUDINARY_SETUP.md) | Cloudinary account setup and image upload |
| [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) | Migrate components from local images to Cloudinary |
| [REDIRECTS_GUIDE.md](./REDIRECTS_GUIDE.md) | Configure 301 redirects for URL changes |

---

## Deployment

- **Platform:** Netlify
- **Build command:** `npm install --legacy-peer-deps && npm run build`
- **Publish directory:** `public`
- **Node version:** 18
- **Production URL:** https://sukoonhealth.com/

Pushes to the main branch trigger automatic deploys. Pull requests get preview deployments.

---

## External Services Summary

| Service | Role |
|---------|------|
| Strapi (Render) | Content management |
| Cloudinary | Image CDN |
| Netlify | Hosting & CDN |
| Google Tag Manager | Analytics & tag management |
| Microsoft Clarity | User behavior analytics |
| LeadSquared | Lead / CRM for form submissions |
