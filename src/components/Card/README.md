A bordered container for one idea: a product level, an agent, a scope.

**Props.** `tone` ("default", "sunken", "inverse"); `eyebrow` (uppercase label); `title` (rendered as an h3); `children` (body text); `footer` (usually one Button); `href` (makes the whole card a link; then do not place a Button or link in `footer`); `as` (element, default div).

**The consumer provides** the content and the heading level context. Cards sit in a grid with `space-6` gaps and fill equal heights.

**Do.** Use at most one `inverse` card per row. Keep body text under 140 characters. **Don't.** Do not add coloured edges, shadows or radii; do not nest cards.
