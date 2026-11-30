NAJAH AI is the AI brand of ALNAJAH ALMUDAMUN TRADING CO. L.L.C (النجاح المضمون للتجارة ذ.م.م), a Dubai company that designs, deploys and operates private AI agents and infrastructure. This system is the single source of truth for its visual identity: build every website, app, dashboard, deck, document and marketing asset from it. Load `tokens.css` and `components/bundle.css`, set `data-theme="light"` or `"dark"` and `dir`/`lang` on the root, and use `window.Najah` for components. Integration, versioning and accessibility details are in the Integration, Versioning and Accessibility sections.

## Design philosophy

Futuristic luxury, architectural minimalism, enterprise intelligence, technological precision, premium typography, high contrast, generous negative space.

- Build with structure, not decoration: a grid, one idea per band, large type, wide margins.
- Let contrast do the work: carbon against white, one flash of emerald. Never add gradients for atmosphere, glows, neon outlines, glass blur, circuit-board or matrix imagery, or any gaming or cyberpunk styling.
- Be precise: align to the 4px grid, use token values exactly, and keep rules at hairline weight.

## Content fundamentals

**Voice.** Measured, precise, restrained. Write like an architect briefing a client, not a vendor selling. State what a thing does and where it stops. Governance comes first: name the limit next to the capability.

- Real headline: "Build your own AI Department in Dubai."
- Real fragments: "Permissions before automation." / "Talk to an AI architect."
- Real calls to action: "Build Your AI Department", "Explore AI Solutions", "Request a consultation", "Build this scope", "Sign in".

**Rules.**

- Use short declarative sentences and plain labels. No hype words (revolutionary, game-changing, supercharge), no exclamation marks, no emoji.
- Never publish a price list, a guaranteed outcome, a compliance guarantee or an implied vendor partnership. Scopes are agreed in a proposal.
- Healthcare copy is administrative only: scheduling, intake, follow-up. Never imply diagnosis or clinical advice.
- Call the company "NAJAH AI" (uppercase, one space) in running text and on the logo. Use "ALNAJAH ALMUDAMUN TRADING CO. L.L.C" only in legal lines, invoices and the lockup.
- Address the reader as "you", the company as "we". Sentence case for headings and buttons; uppercase is reserved for the wordmark and `eyebrow`.
- Publish English, Arabic and Persian equivalents of the same content (see Languages).
- Dates as "24 Nov 2026", phone as "+971 50 821 1104", currency as "AED 8,540".

## Visual foundations

**Colour.** Four brand colours: Pure White (`white`, #FFFFFF), Carbon Black (`carbon`, #080808), Graphite Gray (`graphite`, #666666) and Electric Emerald (`emerald`, #00E676). White and carbon are the primary colours; the neutral gray ramp (`gray-50` … `gray-950`) is the supporting range; emerald is the only accent and the brand's visual signature.

- Set pages on `surface`, text in `ink` and `ink-muted`, and make at most one dominant carbon field per view with `surface-inverse` (hero, footer, the logo block). `surface-sunken` alternates bands.
- Use `accent` (emerald) as a fill or mark, never as body text on light grounds (1.7:1 on white): the ruler's centre mark, one accent button or badge per view, link underlines on hover, and the focus ring in the dark theme. Text on emerald is `on-accent`; emerald text on carbon is allowed (12:1).
- Do not introduce other brand hues. Dark green, navy and earlier identity colours are retired. Status colours (`danger`, `success`, `warning`) are independent functional colours used only inside Notice, Badge and field errors, always with a word or icon; `success` is teal on purpose so it is never mistaken for the brand emerald.
- Both themes are first-class. Use semantic tokens (`surface`, `ink`, `line`…), never the raw palette (`white`, `carbon`…) in components, so themes switch cleanly.

**Type.** Set everything in `sans` (Inter). Use `display`/`display-sm` for the hero headline, `h1`…`h4` for headings with their negative tracking, and `body` for text. Use `display` family (Montserrat 700) only for the wordmark, `eyebrow` and the legal name: always uppercase, tracked 0.08em to 0.18em. Arabic uses `arabic` (Cairo), Persian uses `persian` (Vazirmatn); both are set one size larger than Latin with 30px leading and never letter-spaced. Font files ship in `fonts/` as woff2; do not load fonts from third-party hosts.

**Space and layout.** Work on the 4px grid with `space-*` tokens. Keep content inside `container-max`, pad pages with `gutter-sm` then `gutter-lg` from 768px, and use `space-9` between sections on desktop and `space-8` on mobile. Pages are flat, left-aligned (start-aligned) and generous with white space: leave at least a third of a wide band empty. See Layout.

**Shape and edges.** The system is square: `radius-none` on buttons, inputs, cards and tables; `radius-sm` only on Badge; `radius-md` only on floating layers. Draw edges with `border-hairline` in `line`. Use `border-frame` (4px, `ink`) for the logo frame and at most one feature panel per page.

**Depth.** Prefer borders to shadows. `shadow-raised` is for a resting card on `surface-sunken`; `shadow-overlay` is for menus and dialogs only. No glows.

**The ruler motif.** The brand's one pattern is a vertical measuring ruler: ticks every `space-3` (12px), a longer tick every fourth step in `line-major`, a heavy centre mark in `accent`. It sits beside the "AI" in the logo and beside the hero headline. Reuse it with the `Ruler` component: vertical only, one per view, never as a background texture.

**Imagery.** Prefer diagrams, interface captures and architecture drawings in carbon, white and gray. No stock photography of robots, glowing brains or circuits.

**Focus and states.** Every interactive element shows a solid 2px `focus-ring` outline with 2px offset (carbon on light, emerald on dark). Hover on filled controls moves to `action-bg-hover`; hover on text controls adds an underline. Disabled controls use `opacity-disabled`.

**Motion.** Restrained: 120ms to 200ms ease-out for colour, underline and opacity changes. No bounce, parallax, looping or scroll-jacking. Honour `prefers-reduced-motion`.

## Iconography

NAJAH has no icon set of its own. Components use a small set of inline SVG glyphs drawn on a 24px grid with a 1.75px stroke, square caps, no fill, in `currentColor` (Arrow, Check, Alert, Info, Close, Menu). Treat this as a placeholder to be replaced if a brand icon set is supplied. Never use emoji as icons and never draw icons inside coloured circles.

## What to read next

Logo (four forms and placement), Languages (Arabic, Persian, RTL), Layout (grid, breakpoints, page patterns), Accessibility (standards and contrast pairs), Integration (install, themes, pinning), Versioning (releases and rollback), and each component's guidelines for props and do/don'ts.
