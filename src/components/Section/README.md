A full-width content band with an optional eyebrow, h2 title and lead, holding any content below.

**Props.** `eyebrow`; `title`; `lead`; `tone` ("default", "sunken", "inverse"); `id` (anchor target); children.

**The consumer provides** the section's content, usually a grid of Cards or a DataTable. Alternate `default` and `sunken` bands; use `inverse` at most once per page.

**Do.** Use `space-9` of vertical padding on desktop (applied automatically). **Don't.** Do not nest Sections, and do not put a second h1 in one.
