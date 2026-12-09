# Project memory

## Product intent & audience

- Pro.cv / Zapp — Cape Verde commerce/digitalization products on Next.js. Zapp: WhatsApp/Instagram storefronts for merchants (www.zappcv.com, www.proappcv.com).
- pro.cv positioning: trusted marketplace for property, local products and services across all nine inhabited islands, plus the diaspora. No mention of prices, fees, or free offerings — user explicitly wants focus on mission only.
- User produces physical branded merchandise (QR business cards, A5 pamphlets/brochures, polo shirts) for onboarding in Praia.
- Sourcing hero photos from a Cape Verdean photographer (4–8 landscape originals ≥3840px, different islands, commercial-use permission, white text overlay ready). User communicates with the photographer in Portuguese.

## Brand personality & voice

- Zapp wordmark: bold white "Zapp" + Emerald Green (`#16A34A`) dot; pro.cv brand: "pro" + red dot + "cv", bold blue Geist wordmark.
- Copy in Portuguese (PT) targeting Cabo Verde merchants/diaspora; direct, sales-oriented, mission-driven.

## Visual design & UX direction

- Typography: Geist (bold logo). pro.cv logo assets at 6000×1634px 300 DPI + SVGs in `public/`.
- pro.cv business card (85×55mm): dark navy front with pro.cv logo, headline "O mercado de Cabo Verde, numa só plataforma.", tags Imóveis / Marketplace / Agentes de Confiança; back with agent name, WhatsApp, website, QR code.
- pro.cv A5 brochure: front — headline, mission statement, three sections (property on all islands, local marketplace, verified agents/sellers); back — "Como Funciona a pro.cv" 3 steps (search, contact, publish), diaspora box listing the nine inhabited islands, contact + QR.
- Zapp materials (unchanged): Midnight Slate `#0F172A` card front with green pills; A5 pamphlet with "Zapp × pro.cv" header, 3-step how-it-works, "Selo de Empresa Verificada" callout; shirt graphics front/back.
- Planned homepage hero: wide photo background, white text overlay, safe responsive cropping.

## Decisions, constraints & rationale

- Full builds fail on workspace memory limits (pre-existing); rely on per-page type checks instead.
- Inline SVG QR logic reused; no QR libraries.
- Print Kit page (`/print-kit`) renders materials in-browser with customizer bar + `window.print()`; `@media print` hides chrome, exact mm dimensions, `print-color-adjust: exact`.
- Print materials also exist as ready-to-print PDFs in `public/` (two-page front/back): `pro-cv-business-card.pdf` (85×55mm) and `pro-cv-brochure-a5.pdf` (A5 148×210mm); layouts verified to fit. User re-downloads zip to get new files.
- PDFs use placeholder contact details "Fábio Correia" / "+238 991 23 45" — user must confirm real name/WhatsApp for final files.
- Both pro.cv mission statement and Zapp benefit/step copy were partially assistant-authored — user must review wording. User asked to avoid price mentions; pro.cv materials comply.
- Print advice given: margins None, scale 100%, background graphics on; Chrome/Edge best. 3mm bleed may be needed for dark full-bleed cards — pending printer specs.
- User cannot receive files directly; deliverables go via `public/` folder / code view.
- QR on pro.cv assets must be scan-verified before printing.

## Open questions & assumptions

- Real agent name/WhatsApp for business card + brochure (currently placeholders).
- Final mission statement wording (assistant-authored placeholder for both Zapp and pro.cv materials).
- Printer bleed requirements for business cards.
- Square logo version for profile picture/app icon still potentially wanted.
- Photographer photos not yet delivered; final hero implementation pending. Reuse of photos on print materials unspecified.