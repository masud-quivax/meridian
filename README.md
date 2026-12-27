# Meridian Advisory — Next.js migration

Requires Node.js 20.9+ (Node 22 recommended).

```bash
npm install
npm run dev
```
Open http://localhost:3000. For production: `npm run build` then `npm start`. For Vercel, import this folder as a Next.js project.

## Structure
- `app/`: four App Router pages, metadata, shared layout.
- `components/`: typed JSX page sections and client interaction loader.
- `styles/`: original compiled CSS, fonts, responsive layout and motion.
- `public/assets/`: original local assets and extracted embedded hero images.
- `public/*-interactions.js`: original mobile navigation, filters, form demo and reveal animations.

Native anchor navigation and original image tags are retained intentionally to preserve the existing behavior and appearance. The form is a local demo, not an email or booking backend. No new backend or analytics were added. Original placeholder links remain placeholders.

## Validation
Source files were converted programmatically; npm registry access was unavailable in the conversion environment, so dependency installation, production build and browser visual comparison remain to be performed locally. Run `npm run typecheck` and `npm run build` after installation, and verify all four routes, mobile menu, filters, FAQ and form.
