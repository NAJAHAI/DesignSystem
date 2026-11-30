The sticky site header: compact logo, main navigation, language switch and one call to action. Below 768px the navigation collapses behind a menu button.

**Props.** `nav` ([{ label, href, current }]); `languages` ([{ code, label, href, current }], rendered with `lang` and `hreflang`); `cta` (usually one Button, `accent` variant or `primary`); `logo` (replaces the default compact Logo); `brandHref`; `navLabel`; `languagesLabel`; `tone` ("default" or "inverse").

**The consumer provides** the routing, the current page and language state, and the page `dir`. The header mirrors automatically in RTL because it uses logical properties.

**Do.** Keep to five links or fewer; put the language switch in every page. **Don't.** Do not add a second call to action, and do not hide the language switch on mobile pages without a replacement in the menu.
