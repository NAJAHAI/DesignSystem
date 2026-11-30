A semantic table for comparisons and lists: first column is the row header.

**Props.** `columns` ([{ key, header, align ("end" for numbers), render }]); `rows` (objects with an `id`); `caption` (also the accessible name). The wrapper scrolls horizontally on narrow screens and is keyboard focusable.

**The consumer provides** the data and the column order; the first column should identify the row. Set `align: "end"` on number and currency columns (it flips in RTL) and the table uses tabular figures.

**Do.** Use for deployment-model comparisons and scope summaries. **Don't.** Do not use for layout, and do not put more than six columns on a phone-width view.
