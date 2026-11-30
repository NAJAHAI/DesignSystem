# Layout

## Grid and container

- Breakpoints (tokens `bp-sm` 640, `bp-md` 768, `bp-lg` 1024, `bp-xl` 1280, `bp-2xl` 1536): design mobile first and add layers at each step. CSS media queries cannot read custom properties, so write the literal values; `bundle.css` does.
- Wrap content in `.nj-container`: full width, centred, at most `container-max` (1200px), with `gutter-sm` (16px) side padding below 768px and `gutter-lg` (32px) from 768px.
- Use 4 columns on phones, 8 from 768px and 12 from 1024px, with `space-5` (24px) gutters between columns on mobile and `space-6` (32px) from 768px.
- Vertical rhythm: `space-8` (64px) between bands on mobile, `space-9` (96px) from 768px, `space-7` (48px) between groups inside a band.

## Responsive rules

- Type: `display` (80/80) becomes `display-sm` (44/46) below 768px; `h1` 56 → 36, `h2` 40 → 30, `h3` 28 → 24 on phones. Body stays 16px.
- Touch targets are at least `control-md` (44px) at every size.
- Tables scroll inside their own region on narrow screens (DataTable does this); never let the page scroll sideways.
- Navigation collapses behind a menu button below 768px; the language switch moves into the menu.
- The ruler is hidden below 1024px.

## Page patterns

- **Landing page:** Header, Hero (inverse for the home page), then alternating Section bands (default / sunken), a closing Section with one call to action, Footer.
- **Product or solution page:** Header, Hero (default tone), Section with Cards (3-up on desktop, stacked on mobile), Section with a DataTable comparison, Footer.
- **Form or contact page:** Header, one Section with a two-column layout: copy at the start side, Fields at the end side; stack on mobile with the copy first.
- **Dashboard and application screens:** use the same tokens with a compact density: `control-sm` in tables, `body-sm` for cells, `surface-sunken` as the canvas and `surface-raised` for panels. Keep one primary action per screen.
- **Slides and documents:** carbon (`surface-inverse`) cover with the primary logo, white content pages, the ruler as the only decoration, Inter for text, 16:9, margins of at least `space-7`.

## Negative space

Leave generous empty space: at least 96px above and below hero content on desktop, and a clear zone at least as wide as the content's own column beside narrow text. Whitespace is a design material in this brand, not leftover room.
