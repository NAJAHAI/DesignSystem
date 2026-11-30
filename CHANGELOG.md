# Changelog

All notable changes follow [Semantic Versioning](https://semver.org). Newest first.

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
