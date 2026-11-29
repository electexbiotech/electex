# ELECTEX website

Responsive marketing site for ELECTEX, an electronics, automation and technical solutions business based in Halifax, Nova Scotia. The homepage uses a bright Clean Tech visual system with two core technical service areas plus a separate on-site service: electronics repair/technical services, automation/PLC/custom electronics, and furniture assembly/equipment setup.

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
- `src/PrivacyPolicy.tsx` and `privacy-policy.html` — privacy information for the mailto-based inquiry flow
- `src/styles.css` — responsive visual system and layout
- `public/favicon.svg` — original symbol favicon
- `public/robots.txt` and `public/sitemap.xml` — SEO basics
- `AGENTS.md` — brand, content and development rules for future work

## Vercel deployment

Use the Vite framework preset, `npm run build` as the build command and `dist` as the output directory. The site is compatible with Vercel’s default static hosting. Do not configure a custom domain until the business confirms the domain.

The sitemap currently uses a provisional Vercel URL and should be updated after the final deployment URL or domain is confirmed. Add a canonical URL only once that production URL is verified.

## Contact experience

The request-service form intentionally does not submit to a backend. It prepares a message in the visitor’s email application addressed to `electex.contact@gmail.com`; the visitor reviews and sends it. The form asks visitors to avoid passwords, payment details and other sensitive information. See `/privacy-policy.html` for the current information-handling description.

## Owner approval still required

- Final production domain and canonical URL
- Any future secure form submission provider or photo-upload storage
- Final service scope, pricing language and regulated-work boundaries
- Production deployment and custom-domain activation

## Service policy

The homepage communicates a results-based policy for eligible repair and consultation work: chargeable outcomes are successful repairs or confirmed fault diagnoses, consultation fees apply when an agreed practical solution and deliverable are provided, and pricing is explained before work begins. Parts, materials, third-party expenses, travel, extensive testing and separately commissioned reports require advance agreement. Furniture assembly, equipment setup, software, custom development and installation-related work are separately scoped and quoted.

The current customer-facing language uses the more precise terms “Results-Driven Service,” “Practical Solutions,” and “Transparent Communication.” The homepage stays concise and links to `/service-terms.html` for the detailed policy.

The two core technical service areas are Electronics Repair & Technical Services and Automation, PLC & Custom Electronics. They cover micro-soldering, HDMI/connector work, small appliances, printers/copiers, vintage audio, electronic instruments, networks, smart-home systems, PLC/HMI troubleshooting, control systems, custom electronics, microcontrollers and PCB prototyping, subject to project assessment. Furniture Assembly & Equipment Setup is presented separately as an additional on-site service and is quoted by project.
