# Logo

The NAJAH AI mark is a black block holding the wordmark NAJAH, set in Montserrat Bold at 0.08em tracking, joined to a white panel holding the letters AI beside the vertical ruler, all inside a 4px frame. The ruler's centre mark is Electric Emerald, the brand's signature. Use the `Logo` component or the PNG files in the Logos assets; never retype the wordmark in another face.

## The four forms

- **Lockup** (`variant="lockup"`, 643 × 276): wordmark, the English legal name and the Arabic legal name stacked in the black block. Use on licences, proposals, letterheads, invoices and wherever the legal entity must be named.
- **Primary** (`variant="primary"`, 643 × 200): wordmark and AI only. Use as the default brand mark for decks and covers.
- **Compact** (`variant="compact"`, 451 × 122): one line, NAJAH in a carbon box and AI in a white box inside a 4px frame, as printed on the business cards. Use in headers, footers and email signatures.
- **Symbol** (`variant="symbol"`, 400 × 400): N in the carbon half, AI in the white half. Use for avatars, favicons and app icons.

## Colour and ground

- Default: Carbon Black `#080808` ink on white, centre mark Electric Emerald `#00E676`. Pass `accent={false}` for single-colour uses (fax, stamps, one-colour print), which draws the centre mark in ink.
- Default `tone="auto"` follows the theme: carbon block on light grounds, white block with carbon letters on dark grounds. On `surface-inverse` bands use `tone="inverse"`, which stays correct in both themes. `onLight` and `onDark` are fixed-colour tones for exports and fixed grounds. The logo never mirrors in RTL.
- Never place the logo on photography, gradients or any ground other than `surface`, `surface-sunken` or `surface-inverse`. Navy and other earlier ink options are retired.

## Clear space and size

- Keep clear space equal to the height of the N on every side.
- Minimum widths: lockup 240px, primary 160px, compact 120px, symbol 24px. Below 120px switch to compact or symbol.

## Do not

- Do not stretch, rotate, outline or add shadows, glows or gradients.
- Do not change the tracking, case or typeface of NAJAH, or recolour AI separately from the block.
- Do not remove the frame or the ruler from the primary and lockup forms, or move the emerald mark off the centre tick.
- Do not write "Najah" or "NajahAI" in mixed case in a logo position; in running text use "NAJAH AI".

## Assets

The PNG files in the Logos group are renders of the logo at 3x for placing into documents. On the web prefer the `Logo` component, which draws from live type and stays sharp at every size.
