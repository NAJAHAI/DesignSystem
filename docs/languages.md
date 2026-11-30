# Languages

NAJAH AI publishes in English, Arabic (العربية) and Persian (فارسی). English is the default; all three are first-class and every page, component and template must work in left-to-right and right-to-left.

## Direction

- Set `dir="rtl"` and `lang="ar"` or `lang="fa"` on the element that holds Arabic or Persian content (normally `<html>`), and `dir="ltr"` on English. Use logical CSS properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`).
- Mirror the layout in RTL: navigation order, arrows, table columns, form labels, progress, the sticky header and the footer columns. Do not mirror the logo, phone numbers, URLs, email addresses, code or numerals.
- Components in this system are mirrored by `dir` alone. Test every new view in both directions.
- The ruler motif is vertical and symmetric, so it does not mirror; in RTL the hero text sits at the right and the ruler at the left.

## Typefaces and sizes

- Arabic: `arabic` (Cairo) with `ar-h2` and `ar-body`. Persian: `persian` (Vazirmatn) with `fa-h2` and `fa-body`. Both ship as woff2 in `fonts/`.
- Set Arabic and Persian one size larger than the Latin equivalent and give them 30px body leading: the scripts are denser vertically. For headings use `ar-h2`/`fa-h2` in place of `h2`; for the hero headline use `ar-h2`/`fa-h2` at no more than 56px.
- Never apply letter-spacing to Arabic or Persian (it breaks letter joining), and never use uppercase transforms or the `eyebrow` style for these scripts.
- The Arabic legal name on the lockup is set in Cairo Bold with kashida elongation, as drawn in the logo file. Do not reproduce that elongation in running text.

## Mixed text and numerals

- Wrap a Latin brand or product name inside Arabic or Persian text in `<bdi>` so punctuation stays in place.
- Use Western digits (0–9) in all three languages for prices, phone numbers, licence numbers and dates.
- The company legal names are fixed: English "ALNAJAH ALMUDAMUN TRADING CO. L.L.C", Arabic "النجاح المضمون للتجارة ذ.م.م".

## Controls and language switching

- Buttons, tabs and inputs keep the same size tokens; only text and direction change. Allow 30% extra width for translated button labels and never truncate Arabic or Persian text mid-word.
- The Header's language switch lists each language in its own script (EN, العربية, فارسی), marks the current one with `aria-current` and sets `lang` and `hreflang` on each link. Keep it on every page.
