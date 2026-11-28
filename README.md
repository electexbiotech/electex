# ELECTEX website

Responsive marketing site for ELECTEX, an electronics, automation and technical solutions business based in Halifax, Nova Scotia. The homepage uses a bright Clean Tech visual system with three service areas: electronics/equipment/network services, custom electronics/non-standard automation, and furniture assembly/equipment setup.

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
- `src/ServiceTerms.tsx` and `service-terms.html` — detailed, customer-facing service terms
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

The homepage communicates a results-based policy for eligible repair and consultation work: chargeable outcomes are successful repairs or confirmed fault diagnoses, consultation fees apply when an agreed practical solution and deliverable are provided, and pricing is explained before work begins. Parts, materials, third-party expenses, travel, extensive testing and separately commissioned reports require advance agreement. Furniture assembly, equipment setup, software, custom development and installation-related work are separately scoped and quoted.

The current customer-facing language uses the more precise terms “Results-Driven Service,” “Practical Solutions,” and “Transparent Communication.” The homepage stays concise and links to `/service-terms.html` for the detailed policy.

The three service areas are Electronics, Equipment & Network Services; Custom Electronics & Non-Standard Automation; and Furniture Assembly & Equipment Setup. The first includes micro-soldering, HDMI/connector work, printer/copier diagnostics, audio electronics, networks and connected systems. The second includes PLC/HMI troubleshooting, control systems, custom electronics, microcontrollers and PCB prototyping, subject to project assessment. The third covers practical household and office assembly/setup work quoted by project.
