# Third-party notices

## Aceternity UI — Text Generate Effect

- Component author: **Manu Arora / Aceternity UI** (author field in the official registry).
- Original component: https://ui.aceternity.com/components/text-generate-effect
- Official free registry source: https://ui.aceternity.com/registry/text-generate-effect.json
- Installation reference: https://ui.aceternity.com/installation
- Local derivative: `src/components/ui/text-generate-effect.tsx`.

Retrieved through the official shadcn registry integration (`npx shadcn@latest add @aceternity/text-generate-effect -y`). This is an adaptation of the publicly provided free component, not an Aceternity UI Pro component. No paid code, Pro assets, or paid dependency is used.

Adaptations: inherit the exact blue/cream palette and surrounding typography; render a semantic inline span; retain readable words before animation; use a single screen-reader text alternative; start the stagger on entering the viewport; respect `prefers-reduced-motion`; stop animations on cleanup; correct hook dependencies; and provide explicit inter-word spacing. Upstream ownership and applicable upstream terms are retained; this notice does not relicense the component.

## shadcn/ui

`button.tsx`, `dialog.tsx`, `accordion.tsx`, and `tabs.tsx` were obtained from the official shadcn/ui registry via its CLI. shadcn/ui is distributed under the MIT License, copyright shadcn. Source and license: https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

The generated components use the Radix UI package. This project adjusts the utility alias, substitutes Heroicons for the generated icons, and styles the components to match the editorial design. `components.json` retains the registry and alias configuration.

## Other dependencies

React, Vite, Tailwind CSS, Radix UI, Heroicons, GSAP, Motion, Fontsource, and the test/developer tools retain their respective upstream licenses. In particular, do not assume GSAP or the Aceternity source is relicensed under this project's terms. Dependency license files are installed with their packages. A dependency-license report is emitted by Vite in `dist/.vite/license.md` at production build time.

Fonts are self-hosted through `@fontsource-variable/dm-sans` and `@fontsource/ibm-plex-mono`; their font licenses are included in the respective installed packages. The abstract compass, flight-route panel, favicon, and share-image composition were created for this redesign and do not use stock project screenshots.
