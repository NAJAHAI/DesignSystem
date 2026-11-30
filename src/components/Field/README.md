A labelled text input or textarea with hint and error text.

**Props.** `label` (required, always visible); `type`; `multiline` and `rows` (textarea); `value` / `defaultValue` / `onChange`; `placeholder`; `hint`; `error` (replaces the hint, announces itself, and adds the word "Error:"); `required`; `disabled`; `dir` and `lang` for Arabic or Persian input; `id`, `name`.

**The consumer provides** state and validation. Validate on blur or submit, write errors as the fix ("Enter a complete email address."), and keep labels outside the field: placeholders are examples, not labels.

**Do.** Set `dir="rtl"` on Arabic and Persian fields. **Don't.** Do not rely on the red border alone, and do not hide the label.
