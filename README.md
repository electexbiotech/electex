# ELECTEX website

Responsive marketing site for ELECTEX, an electronics, automation and technical solutions business serving Halifax Regional Municipality, Nova Scotia. The homepage uses a bright Clean Tech visual system, five consolidated technical services, a results-based pricing promise, and secondary on-site assembly/setup services.

## Stack

- React + TypeScript + Vite
- Lucide React icons
- CSS design tokens and responsive layout in `src/styles.css`
- Static, Vercel-ready build with no paid services or backend dependency

## Local development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run check
npm run build
npm run preview
```

## Project structure

- `src/App.tsx` — page composition and interaction behavior
- `src/data.ts` — services, FAQ content and central contact email
- `src/styles.css` — responsive visual system and layout
- `public/favicon.svg` — original symbol favicon
- `public/robots.txt` and `public/sitemap.xml` — SEO basics
- `AGENTS.md` — brand, content and development rules for future work

## Vercel deployment

Use the Vite framework preset, `npm run build` as the build command and `dist` as the output directory. The site is compatible with Vercel’s default static hosting. Do not configure a custom domain until the business confirms the domain.

The sitemap currently uses a provisional Vercel URL and should be updated after the final deployment URL or domain is confirmed. Add a canonical URL only once that production URL is verified.

## Contact experience

The request-service form intentionally does not pretend to submit to a backend. It opens the visitor’s email application with a prefilled message addressed to `electex.contact@gmail.com`. No form data is stored by this website.

## Owner approval still required

- Final production domain and canonical URL
- Whether to add a privacy-policy page
- Any future secure form submission provider or photo-upload storage
- Final service scope, pricing language and regulated-work boundaries
- Production deployment and custom-domain activation

## Service policy

The homepage communicates a results-based policy for eligible repair and consultation work: no fix, no repair labour fee; no viable solution, no consultation fee; and clear pricing before work begins. Parts, materials, third-party expenses, travel, extensive testing and separately commissioned reports require advance agreement. Furniture assembly, software, custom development and installation-related work are separately scoped.
