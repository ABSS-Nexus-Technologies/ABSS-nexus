# ABSS Nexus Technologies — Website Documentation & Launch Summary

**Live Production URL:** [https://abssnexus.in](https://abssnexus.in)  
**Latest Verified Commit:** `a0bfc57` (`main` & `nextjs-migration`)  
**Status:** Production Live & Verified (`80/80` static pages)

---

## 1. Tech Stack & Architecture

- **Framework:** Next.js `16.4.6` (`output: 'export'` static site generation)
- **UI & Language:** React `19.3.1`, TypeScript `7.0.2`, `lucide-react` `1.73.0`
- **Backend / Integrations:** Zod `4.6.7`, Resend `6.34.1`, Razorpay `2.9.8`, Sentry (`@sentry/node` `11.9.0`)
- **Build Output:** Static HTML/CSS/JS exported to `dist/` (`80/80` prerendered routes)

---

## 2. Visual Design System

- **Theme:** **Titanium Monochrome & Champagne Gold** (`fa2bce1`)
  - Dark obsidian/charcoal surfaces (`body.abss-bento-app.dark-theme`) paired with crisp titanium typography (`#f4f4f5`) and warm champagne-gold accents (`#fbbf24`, `#f59e0b`, `#b45309`).
  - Light/dark theme support with WCAG-verified contrast across cards, buttons, navigation, and badges.

---

## 3. Live Subdomain Integrations (`/work/`)

### 1. Hospital Management System & Role-Based Clinical Portal
- **Live URL:** [https://hospital.abssnexus.in/](https://hospital.abssnexus.in/)
- **Case Study Route:** `/work/healthcare-telemedicine-platform`
- **Category:** `Web Apps & SaaS` (`Healthcare • Live Platform` / `Production Live`)
- **Preview Asset:** `public/assets/images/projects/hospital-abssnexus-live.png` (live **Admin Command Center** dashboard capture)
- **Modules:**
  - **Staff & Admin Portal:** Role-based workspaces across Admin, Doctors, Nurses, Pharmacist, Lab Technician, and Receptionist (`Admin Command Center`, KPIs, Financial Overview).
  - **Patient Portal:** Self-service login/registration for appointments, prescriptions, and lab reports.
  - **Pharmacy Module:** Dedicated pharmacy dispensing and workflow portal.

### 2. Founder Portfolio & AI Showcase (`Portfolio • Live`)
- **Live URL:** [https://shubham.abssnexus.in/](https://shubham.abssnexus.in/)
- **Case Study Route:** `/work/personal-portfolio`
- **Preview Asset:** `public/assets/images/projects/shubham-abssnexus-live.png`

---

## 4. Key Site Routes (`80` Static Pages)

| Section | Routes |
| --- | --- |
| **Core** | `/`, `/about`, `/contact`, `/pricing`, `/faq`, `/brand`, `/ecosystem`, `/solutions`, `/industries`, `/report` |
| **Services** | `/services`, `/services/[slug]` (16 service detail pages) |
| **Portfolio & Work** | `/work`, `/work/[slug]` (33 project case studies), `/portfolio` |
| **Blog & Careers** | `/blog`, `/blog/[slug]` (5 posts), `/careers`, `/careers/[slug]` (3 roles) |
| **Legal & SEO** | `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/robots.txt`, `/sitemap.xml` |

---

## 5. Build, Preview & Deployment Commands

```bash
# Development server
npm run dev

# Production static export (webpack)
npx next build --webpack

# Local static preview of exported dist/
python3 -m http.server 3001 -d dist
```

---

## 6. Git Repositories & Sync Status

Both `main` and `nextjs-migration` branches are synced across:
- **`origin`:** `https://github.com/Shubham-ABSS-Nexus-Technologies/ABSS-Nexus-Technologies.git`
- **`abss-org`:** `https://github.com/ABSS-Nexus-Technologies/ABSS-nexus.git`

### Recent Milestones
- `a0bfc57` — Replace hospital preview with live Admin Dashboard screenshot
- `8c26461` — Integrate live Hospital Management System (`hospital.abssnexus.in`)
- `3d3605e` — Update Portfolio Live project image and live URL to `https://shubham.abssnexus.in/`
- `fa2bce1` — Upgrade website to Titanium Monochrome & Champagne Gold theme with WCAG contrast polish
- `1e4356a` — Complete Phase 2 revenue & conversion upgrades (monthly AMC retainers & contact FAQs)
- `db6c712` — Complete Phase 1 authority & trust upgrades for About and Industries pages
