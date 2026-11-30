The brand mark in four forms: `lockup`, `primary`, `compact` and `symbol`. Read `Logo.md` for placement rules.

**Props.** `variant` ("primary" default, "lockup", "compact", "symbol"); `tone` ("auto" default: follows the active theme through tokens; "inverse": for `surface-inverse` bands, in either theme; "onLight" and "onDark": fixed colours for fixed grounds, e.g. exports); `accent` (true by default: the ruler's centre mark is Electric Emerald on the primary and lockup forms; `false` draws it in ink for single-colour uses); `scale` (number, 1 = native size: 643px wide for primary and lockup, 451px compact, 400px symbol); `label` (accessible name, "NAJAH AI" default).

**The consumer provides** the Montserrat (700) and Cairo (700, lockup only) web fonts; the component draws from live type. Place it on `surface`, `surface-sunken` (default `tone="auto"`) or `surface-inverse` (`tone="inverse"`). The logo never mirrors in RTL.

**Do.** Scale with `scale`, never with width or height. Keep clear space equal to the height of the N. Use `compact` below 160px wide and `symbol` below 120px.

**Don't.** Do not recolour AI separately from the block, restyle the tracking, remove the frame, or place the logo on photos or gradients.
