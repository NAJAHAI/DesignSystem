# Brand assets

Everything under `brand/` is built from the design system and follows the same rules: Pure White, Carbon Black, Graphite Gray and Electric Emerald only; Inter, Montserrat, Cairo and Vazirmatn only; square corners; no gradients or glow. `brand/manifest.json` lists each asset with its editable source and its production exports and marks whether it is approved.

## Layout

Each category has `src/` (editable HTML templates) and `exports/` (production files). Contact data lives in one place, `brand/people/people.json`. Never edit an export by hand: change the source or the data, then run `npm run build:brand`.

| Category | Source | Exports | Status |
| --- | --- | --- | --- |
| `business-cards` | `front.html`, `back.html` | PDF and PNG per card (3.5 × 2 in design, 1050 × 600 px) | Approved designs, rebuilt |
| `email-signatures` | `signature.template.html` | HTML, plain text and preview per person | Approved designs, rebuilt |
| `stationery` | `letterhead.html`, `envelope.html` | A4 letterhead, DL envelope (PDF, PNG) | New, pending approval |
| `presentations` | `deck.html` | 16:9 PDF and one PNG per slide | New, pending approval |
| `marketing` | `avatar`, `linkedin-cover`, `og-image` | PNG at platform sizes | New, pending approval |

## Adding a person

Add an entry to `brand/people/people.json`, run `python3 scripts/make-qr.py` (vCard QR codes and signature images), then `npm run build:brand`.

## Rules

- Logos come only from `assets/logos`. Do not redraw or recolour them.
- Emerald appears as a mark (ruler centre tick, accent rule), never as text on a light ground.
- Email signatures use literal hex values because email clients ignore CSS variables; the validator checks that they equal palette values.
- Printed cards have no bleed in the exports; ask the printer for 3 mm bleed and extend the black panel and white ground.
- Exports are raster where a logo is included, because the approved logos are PNG. Vector masters are still needed for large-format print.
