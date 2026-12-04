# Project memory

## Product intent & audience

- Pro.cv — Cape Verde property/marketplace app built with Next.js.
- A new project may share/connect to the same database as the existing app.
- User produces physical branded merchandise (shirts, cards); print-ready logo assets matter.

## Brand personality & voice

- Brand name "Pro.cv": wordmark "pro" + red dot + "cv", bold blue lettering (Geist font bold).

## Visual design & UX direction

- Site typography: Geist (bold for the logo).
- Logo colors: blue lettering with a red dot; white lettering variant for dark backgrounds.
- Logo assets in `public/` (transparent):
  - `pro-cv-logo.png` (blue + red dot) and `pro-cv-logo-white.png` (white + red dot) — now print-quality: 6000×1634 px, 300 DPI.
  - Matching SVG versions (`pro-cv-logo.svg`, `pro-cv-logo-white.svg`) added for printers.

## Decisions, constraints & rationale

- Framework: Next.js.
- Logo PNGs rebuilt at print resolution because originals (1265×360) were screen-only and unsuitable for shirts/cards.
- SVGs also provided since printers prefer vectors; PNGs serve as fallback.
- Earlier font/workspace setup was lost and had to be rebuilt to regenerate the logo.
- Full build verification blocked by workspace memory limits (pre-existing, unrelated to image files).

## Open questions & assumptions

- Scope and relationship of the new project to the existing Cape Verde app unclear (separate app vs. extension).
- Database technology and shared-data architecture not yet specified.
- Square logo version for profile picture/app icon still potentially wanted.
- User cannot receive files directly; must download from the `public` folder via code view.