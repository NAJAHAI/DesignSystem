# Versioning

The system follows semantic versioning, tagged in git as `vMAJOR.MINOR.PATCH` and recorded in `CHANGELOG.md` and `package.json`.

- **MAJOR:** a token or component is renamed or removed, a prop changes meaning, a brand colour or the logo changes, or the default look of a component changes enough to need visual re-approval in products.
- **MINOR:** a new token, component, prop, variant, theme or document; backwards compatible.
- **PATCH:** a fix to a value, a bug, a typo or documentation with no visible redesign.

## Release process

1. Branch, change, and update `CHANGELOG.md` (newest first, grouped Added / Changed / Fixed / Removed) and the version in `package.json`.
2. Run `npm run build` and `npm run validate`; commit the generated files.
3. Open a pull request; the `validate` workflow must pass and a design owner approves.
4. Merge, then tag `vX.Y.Z` on the merge commit and create a GitHub release with the changelog entry.

## Deprecation

Mark a token or component deprecated in a MINOR release (keep it working, note the replacement in its usage text and in the changelog) and remove it no sooner than the next MAJOR release.

## Rollback

Products pin a tag. To roll back, pin the previous tag; to fix forward, release a PATCH. Tags are immutable.
