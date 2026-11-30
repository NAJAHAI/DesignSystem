The inverse site footer: compact logo with contact details, up to three link columns and a legal line.

**Props.** `columns` ([{ title, links: [{ label, href }] }]); `contact` (node); `legal` (string or node, for example the legal entity name); `logo` (replaces the default compact Logo, drawn with `tone="inverse"`).

**The consumer provides** the links and the contact content. Wrap phone numbers and emails in `<bdi>` inside RTL pages so they keep left-to-right order and stay aligned.

**Do.** Show the full legal name "ALNAJAH ALMUDAMUN TRADING CO. L.L.C" in `legal`. **Don't.** Do not add a newsletter form or promotional banners to the footer.
