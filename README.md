# Zaheer Khan — independent developer

A project-led freelance portfolio in royal blue `#014BAA` and light cream `#F8F3F0`. The primary identity is Zaheer Khan; Praxis North appears only as a future studio credit in the footer.

## Run and verify

Node.js 22.22.2 or later is required.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm test
```

Vite serves locally at `http://localhost:5173`; the production build is `dist/`. Vercel uses `vercel.json` to build the Vite app and route project URLs to the SPA. Playwright runs against a local production preview in desktop and mobile Chromium, including axe A/AA automated checks. The screenshot test saves `portfolio-hero.png` and `portfolio-full.png` in `test-results/`. Automated accessibility tests are not a substitute for manual keyboard/device testing.

## What the site shows

- **Pocketware** — an independently built wardrobe app, currently hosted on Cloudflare Workers, not the old Vercel deployment. The public app starts empty. Portfolio screens show the actual app with nine fictional garments and original illustrative art in an isolated guest IndexedDB profile. They do not show customer data.
- **GetMyPlot** — a login-gated redevelopment feasibility/report proof of concept. Its current in-app name is **AEC**. Screens show the actual app using an isolated local SQLite database and its built-in sample project. All figures are illustrative and the DCPR rules/simplified calculations are **not professionally reviewed**; this is not financial or regulatory advice.
- **Prakash Interiors** — a clearly labeled *concept/practice project* with illustrative Unsplash interior photography, not a delivered client commission.
- Five older technical projects remain accessible in an archive and at their legacy `/projects/:category/:id` and `/project/:id` URLs. Unsupported outcome claims and broken source/demo links are not displayed.
- The named testimonials were removed after the owner confirmed they were not genuine. Do not restore them without authentic, approved replacements.

Screenshot provenance and reuse restrictions are in `public/assets/images/README.md`. The original résumé is still `/assets/ZaheerKhalidKhan_CV.pdf`. A specific, prefilled `mailto:` project inquiry is the primary action with a visible direct-email/copy fallback; there is no inert contact form, account requirement, or analytics service.

## Stack and design

React 19 + TypeScript 6 + Vite 8 + Tailwind CSS 4, actual shadcn/ui Dialog/Button components, Heroicons, GSAP ScrollTrigger and a locally adapted Aceternity UI component. The former Angular app was replaced when the requested React libraries were introduced. Registry and licensing details are in `components.json` and `THIRD_PARTY_NOTICES.md`.

The redesign prioritizes project imagery over a long résumé-style page. The header switches between the original cream/blue palette and its exact brand-color inversion; the choice persists when storage is available and is applied before first paint. A native-scroll reading progress bar works with reduced motion, and a small mobile quick-nav appears only between the hero and contact. Copy-email feedback reports success or failure with a selectable fallback. Native scrolling, reduced-motion behavior, focusable mobile navigation and case-study dialogs, back/forward history, and no-JavaScript contact fallback are covered by tests. Fonts are self-hosted through Fontsource. The PNG social image is generated from `public/og-image.svg` with `npm run generate:og`.
