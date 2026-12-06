# Project memory

## Product intent & audience

- Pro.cv / Zapp — Cape Verde commerce/digitalization products on Next.js. Zapp: WhatsApp/Instagram storefronts for merchants (www.zappcv.com, www.proappcv.com).
- User produces physical branded merchandise (QR business cards, A5 pamphlets, polo shirts) for onboarding merchants in Praia; needs print-ready assets.
- Print Kit page built at `/print-kit` (user's `/#/print-kit` mapped to path routing): customizer bar (agent name, WhatsApp, print-mode selector) + `window.print()`; inline SVG QR to `https://www.zappcv.com` (or upload PNG); `@media print` hides chrome, exact mm dimensions, `print-color-adjust: exact`. No heavy libraries (no lucide-react, no PDF packages) — inline SVGs only, per user constraint.

## Brand personality & voice

- Zapp wordmark: bold white "Zapp" + Emerald Green (`#16A34A`) dot; accent dot variants in emerald/crimson.
- pro.cv brand: "pro" + red dot + "cv", bold blue Geist wordmark.
- Copy in Portuguese (PT) targeting Cabo Verde merchants; voice is direct, sales-oriented, anti-commission ("0% Comissões").

## Visual design & UX direction

- Typography: Geist (bold logo).
- pro.cv logo: blue lettering + red dot; `pro-cv-logo.png` / `pro-cv-logo-white.png` at 6000×1634 px, 300 DPI, plus matching SVGs in `public/`.
- Business card (85×55mm): front Midnight Slate `#0F172A` with Zapp wordmark, PT headline, 3 green pills, URL; back white with agent name, "Consultor de Onboarding & Parcerias", WhatsApp, URLs, SVG QR + "Aponte a câmara para ver uma loja demo".
- A5 pamphlet (148×210mm): front "Zapp × pro.cv" header, PT headline, mission statement box, 3 benefit blocks; back "Como Funciona em 3 Passos", "Selo de Empresa Verificada" trust callout, dynamic agent contact box.
- Shirt graphics: front left-chest Zapp emblem (white-on-dark and dark-on-white), back "zappcv.com" + tagline for heat-press/embroidery.

## Decisions, constraints & rationale

- Full builds fail on workspace memory limits (pre-existing); use lighter per-page type checks instead — build failures unrelated to recent code.
- User's hash-route request resolved as plain path since app doesn't use `#` routing — confirmed acceptable.
- Reused existing QR drawing logic rather than adding a library.
- Mission statement and benefit/step descriptions were partially invented (user gave openings only) — user should review wording.
- Print advice given: margins None, scale 100%, background graphics on; Chrome/Edge best.
- 3mm bleed may be needed for dark full-bleed cards — pending user's printer.
- User cannot receive files directly; must access via `public/` folder / code view.

## Open questions & assumptions

- Exact full mission statement text (tail was authored by assistant).
- Printer bleed requirements for business cards.
- Square logo version for profile picture/app icon still potentially wanted.
- Earlier question on new project vs. existing Cape Verde app relationship appears resolved: same ecosystem (Zapp × pro.cv cross-branded).