Actions. One primary button per view; everything else is secondary, ghost or inverse.

**Props.** `variant` ("primary", "secondary", "ghost", "accent", "inverse"); `size` ("sm" 36px, "md" 44px default, "lg" 52px); `arrow` (adds a directional arrow that mirrors in RTL); `href` (renders an `<a>`); `disabled`; `block`; `onClick`; `ariaLabel`. Children are the label.

**The consumer provides** the label text in sentence case, 1 to 4 words ("Build Your AI Department" is the one title-case exception: it is the product call to action). Use `inverse` and `accent` only on `surface-inverse` grounds: `accent` is Electric Emerald with `on-accent` text and is the one signature call to action of a dark band (at most one per view); on light grounds the primary button stays carbon.

**Do.** Pair a primary and a secondary at most. Use `ghost` with `arrow` for low-pressure routes like "Talk to an AI architect". Use `sm` only in dense desktop tables.

**Don't.** Do not use a primary button for destructive actions, put two primaries side by side, or shorten the 44px height on touch screens.
