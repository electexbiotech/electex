# ELECTEX development guide

## Brand and content rules

- Brand: ELECTEX. Descriptor: Electronics, Automation & Technical Solutions. Slogan: Repair. Restore. Innovate.
- Use English only. Never add Chinese characters or untranslated UI text.
- Use only verified business information. Official email: `electex.contact@gmail.com`; service area: Halifax Regional Municipality, Nova Scotia, Canada.
- Do not invent an address, phone number, business hours, certifications, awards, reviews, warranties, years in business, customer counts or commercial customers.
- Describe smart-home, networking, CCTV and automation services conservatively. Do not imply licensed electrical work or regulated installation credentials.
- Avoid repair guarantees. Work is subject to assessment and feasibility.

## Technical conventions

- React + TypeScript + Vite. Keep components and content data-driven.
- Centralize editable business data in `src/data.ts`.
- Use the palette in `src/styles.css`: deep navy `#102B45`, technical blue `#086CA9`, teal `#009E83`, neutral `#F5F8FA`.
- Keep the site mobile-first, keyboard-accessible, semantic and respectful of `prefers-reduced-motion`.
- Use Lucide icons or original SVG artwork. Never add third-party logos or stock imagery without approval.
- The request form remains a transparent email handoff unless a secure backend is explicitly configured. Never add secrets to frontend code.

## Future Codex tasks

- Inspect the existing implementation before editing.
- Run `npm run check` and `npm run build` after changes.
- Do not deploy, configure a custom domain, activate paid services or add a submission backend without owner approval.
- Update `README.md` when setup, deployment or approval requirements change.
