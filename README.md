# NAJAH AI Design System

The official, single source of truth for the NAJAH AI visual identity (ALNAJAH ALMUDAMUN TRADING CO. L.L.C). Websites, apps, dashboards, products, presentations, documents and marketing content all build from this repository.

**Current version:** 1.1.0 (see [CHANGELOG.md](CHANGELOG.md)).

## What is inside

| Path | Contents |
| --- | --- |
| `tokens/tokens.json` | Source of all design tokens: colour (light and dark), type, spacing, radius, border, shadow, size, breakpoint, opacity |
| `tokens/tokens.css` | Generated CSS custom properties, themes, `@font-face` and type classes |
| `dist/tokens.resolved.json` | Every token resolved per theme, for design tools and native apps |
| `fonts/` | Inter, Montserrat, Cairo and Vazirmatn as woff2 (OFL-1.1) |
| `assets/logos/` | Logo renders (lockup, primary, compact, symbol, on-dark) |
| `brand/` | Corporate assets: business cards, email signatures, stationery, presentation template, marketing; each with editable `src/` and production `exports/` (see [docs/brand-assets.md](docs/brand-assets.md)) |
| `src/components/` | Component library: `bundle.js`, `bundle.css`, types, and per-component guidelines and previews |
| `previews/` | Generated interactive previews; open `previews/index.html` |
| `docs/` | Brand guidelines, logo, languages and RTL, layout, accessibility, integration, versioning |
| `scripts/` | `build.mjs` (generate), `validate.mjs` (check), `build-brand.mjs` (render brand assets), `make-qr.py` (contact QR codes) |

## The brand in one screen

Pure White `#FFFFFF` and Carbon Black `#080808` are the primary colours, Graphite Gray `#666666` and a neutral gray ramp support them, and Electric Emerald `#00E676` is the only accent and the visual signature. Typography is Inter with Montserrat for the wordmark; Cairo and Vazirmatn cover Arabic and Persian. The system is square, high contrast, generous with space, and available in light and dark themes and in LTR and RTL.

## Use it

```
npm install github:NAJAHAI/DesignSystem#v1.1.0
```

```
<link rel="stylesheet" href="…/tokens/tokens.css">
<html data-theme="light" dir="ltr" lang="en">
```

Full instructions, including pinning, updating and rolling back, are in [docs/integration.md](docs/integration.md).

## Work on it

```
npm run build      # regenerate tokens.css, dist/ and previews/
npm run validate   # tokens, contrast, palette rules, components, brand assets, generated files
npm run build:brand  # re-render brand/ exports (needs Playwright and Chromium)
```

Every change goes through a pull request that passes the `validate` workflow, updates `CHANGELOG.md` and follows [docs/versioning.md](docs/versioning.md). Never edit generated files by hand.

## Documentation

[Brand guidelines](docs/brand-guidelines.md) · [Logo](docs/logo.md) · [Languages and RTL](docs/languages.md) · [Layout](docs/layout.md) · [Accessibility](docs/accessibility.md) · [Brand assets](docs/brand-assets.md) · [Integration](docs/integration.md) · [Versioning](docs/versioning.md)
