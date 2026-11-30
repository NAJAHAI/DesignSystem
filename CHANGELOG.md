# Changelog

All notable changes follow [Semantic Versioning](https://semver.org). Newest first.

## [1.1.0] - 2026-11-30

Corporate brand assets join the design system.

### Added
- `brand/` with a standard layout per category (`src/` editable, `exports/` production) and `brand/manifest.json` listing every asset, its source, its exports and its approval status.
- Business cards: front and per-person back, rebuilt as editable HTML from the approved printed designs (3.5 × 2 in), exported as PDF and PNG for Ehsan Rahimi and Masi Karimi.
- Email signatures: one template, per-person HTML, plain-text and preview, with vCard QR codes (`brand/people/`).
- Stationery: A4 letterhead and DL envelope (new, pending brand-owner approval).
- Presentation: 16:9 template with cover, section, content, statistic and closing slides (new, pending approval).
- Marketing: social avatar, LinkedIn cover and share image (new, pending approval).
- `docs/brand-assets.md`; scripts `build-brand.mjs` and `make-qr.py`; validator checks for brand assets.

### Changed
- Repository name in docs and package metadata is now `NAJAHAI/DesignSystem`.

### Notes
- The original card PDFs are flattened artwork with no editable source, so the cards were rebuilt from design tokens. The front keeps the approved wording, including "AI Department, Gebral", exactly as printed.
- The website repository `NAJAHAI/NAJAHAI` is still not merged and has not been changed.

## [1.0.0] - 2026-11-30

First official release. The repository is the single source of truth for the NAJAH AI visual identity.

### Added
- Design tokens (`tokens/tokens.json`, generated `tokens/tokens.css`, resolved `dist/tokens.resolved.json`): colour in light and dark themes, type scale in three scripts, spacing, radius, border, shadow, size, breakpoint and opacity.
- Final brand palette: Pure White `#FFFFFF`, Carbon Black `#080808`, Graphite Gray `#666666` and Electric Emerald `#00E676` (the only accent), a neutral gray ramp, and independent status colours.
- Self-hosted fonts: Inter, Montserrat, Cairo and Vazirmatn (woff2, OFL-1.1).
- Logo renders (lockup, primary, compact, symbol, and on-dark forms) with an emerald ruler centre mark.
- Components: Logo, Button, Badge, Card, Field, Tabs, DataTable, Notice, Ruler, Header, Hero, Section, Footer, with live previews, guidelines and TypeScript types.
- Interactive previews with theme and direction toggles (`previews/index.html`).
- Documentation: brand guidelines, logo, languages and RTL, layout and responsive patterns, accessibility, integration, versioning.
- Tooling: `npm run build`, `npm run validate` (contrast, tokens, structure, palette rules) and a CI workflow.

### Removed
- Earlier identity colours: navy `#0b1f3a`, the green-tinted `#f3f5f3` surface and other non-palette hues.

### Notes
- Not yet merged from the company website repository (`NAJAHAI/NAJAHAI`): it could not be read during this release. Website-specific values, fonts and components will be reconciled in a later release, with this system taking priority on conflicts.
