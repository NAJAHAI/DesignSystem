Underline tabs that switch between panels of related content in place.

**Props.** `items` ([{ id, label, content }]); `value` and `onChange` (controlled) or `defaultValue` (uncontrolled); `label` (accessible name of the tablist). Arrow keys, Home and End move between tabs and mirror in RTL.

**The consumer provides** two to six items with short labels (one or two words). Keep panels the same rough height to avoid layout jumps.

**Do.** Use for scenario and industry selectors. **Don't.** Do not use tabs for navigation between pages; use links.
