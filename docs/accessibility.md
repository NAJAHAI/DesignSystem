# Accessibility

The system targets WCAG 2.2 AA everywhere and AAA for body text in the carbon/white pairs.

## Contrast (checked by `npm run validate`)

Minimum ratios, measured in both themes. Text 4.5:1 (3:1 at 24px and above or bold 19px and above); borders, focus rings and meaningful icons 3:1.

| Pair | Light | Dark |
| --- | --- | --- |
| `ink` on `surface`, `surface-sunken`, `surface-raised` | 18.4 to 20.0 | 18.1 to 20.0 |
| `ink-muted` on `surface`, `surface-sunken`, `surface-raised` | 5.3 to 5.7 | 7.2 to 7.9 |
| `ink-inverse` on `surface-inverse` | 20.0 | 20.0 |
| `ink-inverse-muted` on `surface-inverse` | 10.1 | 5.7 |
| `on-accent` on `accent` | 12.0 | 12.0 |
| `border-control` on surfaces | 5.3 to 5.7 | 5.2 to 5.8 |
| `focus-ring` on surfaces | 18.4 to 20.0 | 10.8 to 12.0 |
| `danger`, `success`, `warning` on `surface` and their `-bg` | 5.4 to 6.8 | 7.3 to 11.8 |

`accent` (Electric Emerald) as text on a light ground is 1.7:1 and is forbidden; use it only as a fill, mark or on carbon.

## Rules for every surface

- Never rely on colour alone: status always carries a word or icon (Notice, Badge, field errors do this).
- Every interactive element shows a visible focus ring (`focus-ring`, 2px, 2px offset) and works with the keyboard: Tab order follows reading order, Tabs use arrow keys (mirrored in RTL), Header menu is a real button with `aria-expanded`.
- Use real elements: `button`, `a href`, `label` with `input`. Do not add `role="button"` to a div.
- Label every field with a visible `label`; describe errors with `aria-describedby` and announce them (Field does this).
- Set `lang` and `dir` correctly for each language block; wrap mixed-language fragments.
- Respect `prefers-reduced-motion`; no motion is essential. No content flashes more than three times a second.
- Touch targets at least 44 × 44px.
- Images carry alt text; decorative images and the ruler are hidden from assistive technology.

## Testing checklist before release

1. Run `npm run validate` (contrast, tokens, structure).
2. Open `previews/index.html` in both themes and both directions, and tab through every component.
3. Zoom to 200% and 400%: no loss of content or horizontal page scroll.
4. Run a screen reader pass on Header, Tabs, Field with error, DataTable and Notice.
