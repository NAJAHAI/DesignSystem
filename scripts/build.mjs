// Generates tokens/tokens.css, dist/tokens.resolved.json and previews/*.html from the sources.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, read, readJSON, resolveColor, FAMILIES } from './lib.mjs';

const tokens = readJSON('tokens/tokens.json');
const pkg = readJSON('package.json');
const themes = tokens.color.themes.map((t) => t.id);
const first = themes[0];
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), s); };

/* ---------- tokens.css ---------- */
const colorValue = (t, theme) => {
  let v = typeof t.value === 'string' ? t.value : (t.value[theme] ?? t.value[first]);
  const m = /^\{([^}]+)\}$/.exec(v);
  return m ? `var(--${m[1]})` : v.toLowerCase();
};
const plain = (t, theme) => (typeof t.value === 'string' ? t.value : (t.value[theme] ?? t.value[first]));
const lines = [`/* ${tokens.name} v${pkg.version}: generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */`];

for (const f of tokens.type.fonts) {
  lines.push(`@font-face{font-family:"${f.family}";src:url("../${f.file}") format("woff2");font-weight:${f.weight};font-style:${f.style || 'normal'};font-display:swap;${f.unicodeRange ? `unicode-range:${f.unicodeRange};` : ''}}`);
}
const shadows = tokens.shadow.tokens;
const block = (theme) => {
  const body = [];
  for (const t of tokens.color.tokens) body.push(`--${t.name}:${colorValue(t, theme)};`);
  for (const t of shadows) body.push(`--${t.name}:${plain(t, theme)};`);
  return body.join('');
};
lines.push(`:root,[data-theme="${first}"]{${block(first)}}`);
for (const th of themes.slice(1)) lines.push(`[data-theme="${th}"]{${block(th)}}`);
const root = [];
for (const fam of ['spacing', 'radius', 'border', 'size', 'breakpoint', 'opacity']) for (const t of tokens[fam].tokens) root.push(`--${t.name}:${t.value};`);
for (const [k, v] of Object.entries(tokens.type.families)) root.push(`--font-${k}:${v};`);
lines.push(`:root{${root.join('')}}`);
for (const g of tokens.type.groups) for (const s of g.styles) {
  const fam = s.family || g.family;
  const decl = [`font-family:var(--font-${fam})`, `font-size:${s.fontSize}`, s.lineHeight && `line-height:${s.lineHeight}`, `font-weight:${s.fontWeight}`, s.letterSpacing && `letter-spacing:${s.letterSpacing}`].filter(Boolean).join(';');
  lines.push(`.${s.name}{${decl}}`);
}
lines.push(`:where([dir="rtl"]) .eyebrow,:where([lang="ar"]) .eyebrow,:where([lang="fa"]) .eyebrow{letter-spacing:0;text-transform:none}`);
write('tokens/tokens.css', lines.join('\n') + '\n');

/* ---------- dist/tokens.resolved.json ---------- */
const resolved = { name: tokens.name, version: pkg.version, themes: {}, space: {}, radius: {}, border: {}, size: {}, breakpoint: {}, opacity: {}, shadow: {}, type: tokens.type };
for (const th of themes) {
  resolved.themes[th] = {};
  for (const t of tokens.color.tokens) resolved.themes[th][t.name] = resolveColor(tokens, t.name, th);
  resolved.shadow[th] = Object.fromEntries(shadows.map((t) => [t.name, plain(t, th)]));
}
for (const [fam, key] of [['spacing', 'space'], ['radius', 'radius'], ['border', 'border'], ['size', 'size'], ['breakpoint', 'breakpoint'], ['opacity', 'opacity']])
  for (const t of tokens[fam].tokens) resolved[key][t.name] = t.value;
write('dist/tokens.resolved.json', JSON.stringify(resolved, null, 2) + '\n');

/* ---------- interactive previews ---------- */
const comps = fs.readdirSync(path.join(ROOT, 'src/components'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const REACT = 'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js';
const REACTDOM = 'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js';
const bootstrap = `<script>(function(){var q=new URLSearchParams(location.search);var d=document.documentElement;d.setAttribute('data-theme',q.get('theme')||'light');d.setAttribute('dir',q.get('dir')||'ltr');d.setAttribute('lang',q.get('lang')||(q.get('dir')==='rtl'?'ar':'en'));})();</script>`;
const head = (title, rel) => `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="stylesheet" href="${rel}tokens/tokens.css"><link rel="stylesheet" href="${rel}src/components/bundle.css">${bootstrap}`;
const scripts = (rel) => `<script src="${REACT}"></script><script src="${REACTDOM}"></script><script src="${rel}src/components/bundle.js"></script>`;
for (const c of comps) {
  if (c === 'Cover') continue;
  let html = read(`src/components/${c}/preview.html`).replace(/^<!--[\s\S]*?-->\s*/, '');
  html = html.replace('<head><meta charset="utf-8">', `<head>${head(`NAJAH AI / ${c}`, '../')}`);
  html = html.replace('</head>', `${scripts('../')}</head>`);
  write(`previews/${c}.html`, html);
}
const list = comps.filter((c) => c !== 'Cover');
const index = `<!doctype html><html><head>${head('NAJAH AI design system: component previews', '../')}<style>
body{margin:0;background:var(--surface);color:var(--ink);font-family:var(--font-sans)}
.bar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:12px 24px;background:var(--surface);border-bottom:1px solid var(--line)}
.bar strong{margin-inline-end:auto}.bar button{min-height:36px;padding:0 14px;font:inherit;font-weight:600;background:transparent;color:var(--ink);border:2px solid var(--ink);cursor:pointer}
.bar button[aria-pressed="true"]{background:var(--ink);color:var(--ink-inverse)}
.bar :focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}
main{display:grid;gap:32px;padding:24px;max-width:1200px;margin:0 auto}
h2{margin:0 0 8px;font-size:20px}iframe{width:100%;border:1px solid var(--line);background:var(--surface)}
</style></head><body>
<div class="bar"><strong>NAJAH AI design system v${pkg.version}</strong>
<span>Theme</span><button data-k="theme" data-v="light">Light</button><button data-k="theme" data-v="dark">Dark</button>
<span>Direction</span><button data-k="dir" data-v="ltr">LTR</button><button data-k="dir" data-v="rtl">RTL</button></div>
<main>${list.map((c) => `<section><h2>${c}</h2><iframe title="${c} preview" src="${c}.html" height="${(read(`src/components/${c}/preview.html`).match(/height=(\d+)/) || [0, 400])[1]}"></iframe></section>`).join('')}</main>
<script>(function(){var q=new URLSearchParams(location.search);var st={theme:q.get('theme')||'light',dir:q.get('dir')||'ltr'};
function apply(){var d=document.documentElement;d.setAttribute('data-theme',st.theme);d.setAttribute('dir',st.dir);
document.querySelectorAll('button[data-k]').forEach(function(b){b.setAttribute('aria-pressed',String(st[b.dataset.k]===b.dataset.v));});
document.querySelectorAll('iframe').forEach(function(f){var u=f.getAttribute('src').split('?')[0];f.setAttribute('src',u+'?theme='+st.theme+'&dir='+st.dir);});}
document.querySelectorAll('button[data-k]').forEach(function(b){b.addEventListener('click',function(){st[b.dataset.k]=b.dataset.v;apply();});});apply();})();</script>
</body></html>`;
write('previews/index.html', index);
console.log(`built tokens.css, dist/tokens.resolved.json, ${list.length + 1} preview pages`);
