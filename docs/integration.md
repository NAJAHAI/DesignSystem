# Integration

The repository `NAJAHAI/design-system` is the single source of truth. Consume it by version tag, never by branch.

## Install, pinned

```
npm install github:NAJAHAI/design-system#v1.0.0
```

The repository is private: give CI and developers read access (a deploy key or a fine-grained token with `Contents: read`). Alternatives: vendor the `tokens/`, `fonts/` and `src/components/` folders at a tag with `git subtree`, or publish the package to a private registry.

## Use the tokens

Link the generated stylesheet once, before your own CSS, and set the theme and direction on the root element:

```
<link rel="stylesheet" href="/vendor/najah/tokens/tokens.css">
<html data-theme="light" dir="ltr" lang="en">
```

Switch to `data-theme="dark"` for the dark theme. Reference tokens only through custom properties (`var(--ink)`, `var(--space-5)`) and the type classes (`.h2`, `.body`). Never copy hex values into product code. `tokens/tokens.json` is the machine-readable source (aliases included) and `dist/tokens.resolved.json` has every value resolved per theme for design tools and native apps.

Fonts are bundled: `tokens.css` declares `@font-face` for the woff2 files in `fonts/` with relative URLs, so keep the `tokens/` and `fonts/` folders side by side or rewrite the URLs in your build.

## Use the components

React 18 projects: load `src/components/bundle.css` after `tokens.css`, then load `bundle.js` (a classic script that assigns `window.Najah`) after React and ReactDOM, and use `window.Najah.Button` and the other components. Types are in `src/components/index.d.ts`. Other stacks (Vue, Svelte, server templates): use the class names in `bundle.css` (`nj-btn`, `nj-card`…) with the markup shown in each component's preview.

## Interactive previews

`previews/index.html` renders every component with theme and direction toggles. Run `npm run build` after any change to refresh `tokens/tokens.css`, `dist/` and `previews/`.

## Updating and rolling back

- Update: change the tag (`#v1.1.0`), reinstall, run the product's visual tests, read `CHANGELOG.md` for the notes.
- Roll back: pin the previous tag (`#v1.0.0`) and reinstall. Tags are never moved or deleted.
- Never fork a component to restyle it: request a change in this repository.

## Ownership

Brand and design owners approve changes to `tokens/`, `assets/` and `docs/`; engineers review `src/` and `scripts/`. All changes go through pull requests that pass the `validate` workflow.
