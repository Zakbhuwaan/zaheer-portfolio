# Praxis North — Zaheer Khan

An editorial portfolio in royal blue `#014BAA` and light cream `#F8F3F0`.

## Run locally

Use a modern Node.js runtime (22.22.2 or later; verified here with Node 26.12.1).

```sh
npm ci
npm run dev
```

Vite serves the application at `http://localhost:5173`. No API keys, environment variables, database, or third-party font requests are required.

```sh
npm run typecheck
npm run lint
npm run build
npm run preview  # http://localhost:4173
```

The production artifact is `dist/`. Vercel is configured to build it with Vite and fall back to `index.html` for project URLs. Nothing has been deployed by this redesign.

## Stack and migration

The previous Angular 18 application has been replaced, rather than retaining two competing apps. This branch uses **React 19, TypeScript 6, Vite 8, Tailwind CSS 4**, **GSAP ScrollTrigger**, **Heroicons**, **shadcn/ui** on Radix primitives, and an adapted **Aceternity UI Text Generate Effect** using Motion. TypeScript 6 is deliberate: the installed typescript-eslint version does not support TypeScript 7 yet.

Real shadcn components were installed from the official registry using:

```sh
npx shadcn@latest add button dialog accordion tabs -y
npx shadcn@latest add @aceternity/text-generate-effect -y
```

`components.json` configures the `@/` alias and Aceternity's official registry. The generated local components are in `src/components/ui/`. Imports, icons, tokens, and accessibility behavior were adapted for this project; these are not imitations or Angular wrappers. See `THIRD_PARTY_NOTICES.md` for provenance.

### Content

- `src/data/*.json` retains original projects, timeline, certifications, skills, and services/process/availability. Fabricated testimonials were removed after the site owner confirmed they were not genuine.
- Original typed models are retained alongside the data. `src/data/index.ts` checks imported data and narrows category/status values at the boundary.
- Missing project screenshots are intentionally not rendered. Editorial numbered panels replace broken image references without fabricating screenshots.
- Every project opens an accessible, keyboard-dismissable shadcn Dialog containing the complete description, technology, features, original outcomes, and real links. A link to the GitHub profile is labelled **GitHub profile**, not source repository. Only the LinkedIn Post Generator currently has a live demo URL in the original data.
- Both original PDFs are retained in `public/assets/`. The primary résumé URL is unchanged: `/assets/ZaheerKhalidKhan_CV.pdf`.
- Existing `/projects/:category/:id` links and `/project/:id` links open the corresponding detail dialog. Browser back/forward works with the dialog history. Closing a directly loaded project returns to `/#projects`.
- DM Sans and IBM Plex Mono are bundled locally through Fontsource. The serif accent uses a system Georgia/Times fallback.

### Interaction and accessibility

Native scrolling is retained: there is no scroll hijacking or smooth-scroll framework. GSAP provides entry reveals, staggered lists, rules, the scroll progress line, compass parallax, and the closing chapter drift. Contexts, matchMedia callbacks, and event listeners are cleaned up. Content is visible before animation; reduced motion disables GSAP and Aceternity animation and smooth scrolling.

The site includes a skip link, mobile navigation with a focus-trapped Dialog, accessible project filters, keyboard Escape and focus restoration, 44px action targets, service/experience accordions, email links, and clipboard success/failure feedback. If clipboard permission is unavailable, a selectable email field appears; there is no nonfunctional contact form.

Title, description, a PNG Open Graph image (editable SVG source; regenerate with `npm run generate:og` after installing Chromium), theme color, favicon, and robots are provided. A canonical URL and domain-specific sitemap are deliberately omitted because this repository does not establish a production hostname. Set those once the intended domain is confirmed.

## Browser verification

```sh
npx playwright install chromium
npm run build
npm test
```

On a Linux host missing browser libraries, use `npx playwright install --with-deps chromium`.

The Playwright suite runs against the actual production preview in desktop Chromium and a mobile Chromium/iPhone-sized context. It covers all filters, every project dialog and honest link, focus/Escape behavior, legacy URLs, mobile navigation, accordions, the preserved PDF response, content counts, runtime errors, horizontal overflow from 320px to 1920px, reduced motion, clipboard success/failure, exact colors, visible CTA text, actual GSAP scroll response, and automated axe WCAG A/AA checks of the page/dialog/menu. The clipboard test intentionally substitutes only the browser permission boundary to exercise both outcomes. It does not fake project or portfolio data.

Screenshots are saved under `test-results/portfolio-capture-finished-desktop-and-mobile-layouts-{desktop,mobile}/`, including `portfolio-hero.png` and `portfolio-full.png`. The HTML report is `playwright-report/index.html`. These generated artifacts are ignored by git. Automated axe checks are not a claim of full accessibility certification; manual keyboard and visual review remain important.
