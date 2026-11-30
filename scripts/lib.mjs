import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
export const readJSON = (p) => JSON.parse(read(p));
export const exists = (p) => fs.existsSync(path.join(ROOT, p));

export const FAMILIES = ['color', 'spacing', 'radius', 'shadow', 'border', 'size', 'breakpoint', 'opacity'];

/** Resolve a colour token value for a theme, following {alias} references. */
export function resolveColor(tokens, name, theme, seen = []) {
  const themes = tokens.color.themes.map((t) => t.id);
  const t = tokens.color.tokens.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown colour token "${name}"`);
  if (seen.includes(name)) throw new Error(`Alias cycle: ${[...seen, name].join(' -> ')}`);
  let v = typeof t.value === 'string' ? t.value : (t.value[theme] ?? t.value[themes[0]]);
  const m = /^\{([^}]+)\}$/.exec(v);
  return m ? resolveColor(tokens, m[1], theme, [...seen, name]) : v.toLowerCase();
}

export function luminance(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** The pairs the system guarantees. min = required ratio. */
export const PAIRS = [
  ['ink', 'surface', 4.5], ['ink', 'surface-sunken', 4.5], ['ink', 'surface-raised', 4.5],
  ['ink-muted', 'surface', 4.5], ['ink-muted', 'surface-sunken', 4.5], ['ink-muted', 'surface-raised', 4.5],
  ['ink-inverse', 'surface-inverse', 4.5], ['ink-inverse-muted', 'surface-inverse', 4.5],
  ['on-accent', 'accent', 4.5], ['action-fg', 'action-bg', 4.5], ['action-fg', 'action-bg-hover', 4.5],
  ['border-control', 'surface', 3], ['border-control', 'surface-sunken', 3], ['border-control', 'surface-raised', 3],
  ['focus-ring', 'surface', 3], ['focus-ring', 'surface-sunken', 3], ['focus-ring', 'surface-raised', 3],
  ['danger', 'surface', 4.5], ['danger', 'danger-bg', 4.5], ['ink', 'danger-bg', 4.5],
  ['success', 'surface', 4.5], ['success', 'success-bg', 4.5], ['ink', 'success-bg', 4.5],
  ['warning', 'surface', 4.5], ['warning', 'warning-bg', 4.5], ['ink', 'warning-bg', 4.5],
];
