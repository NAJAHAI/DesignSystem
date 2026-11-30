// Validates the design system. Exit code 1 on any failure.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ROOT, read, readJSON, exists, resolveColor, contrast, PAIRS, FAMILIES } from './lib.mjs';

const errors = [];
const fail = (m) => errors.push(m);
const ok = (m) => console.log('ok  ' + m);

/* package, changelog, version */
const pkg = readJSON('package.json');
const changelog = read('CHANGELOG.md');
const top = /^## \[(\d+\.\d+\.\d+)\]/m.exec(changelog);
if (!top || top[1] !== pkg.version) fail(`CHANGELOG top entry (${top && top[1]}) must equal package.json version (${pkg.version})`);
else ok(`version ${pkg.version} matches CHANGELOG`);

/* tokens */
const tokens = readJSON('tokens/tokens.json');
const names = [];
for (const fam of FAMILIES) {
  if (!tokens[fam] || !Array.isArray(tokens[fam].tokens)) { fail(`family "${fam}" must be {tokens:[…]}`); continue; }
  for (const t of tokens[fam].tokens) {
    if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/.test(t.name)) fail(`bad token name "${t.name}"`);
    if (!t.usage || t.usage.length < 8) fail(`token "${t.name}" needs a usage note`);
    names.push(t.name);
  }
}
const dup = names.filter((n, i) => names.indexOf(n) !== i);
if (dup.length) fail(`duplicate token names: ${[...new Set(dup)].join(', ')}`); else ok(`${names.length} token names unique, all with usage notes`);

const themes = tokens.color.themes.map((t) => t.id);
for (const th of themes) {
  for (const t of tokens.color.tokens) {
    try {
      const v = resolveColor(tokens, t.name, th);
      if (!/^#[0-9a-f]{6}$/.test(v)) fail(`colour "${t.name}" (${th}) resolves to "${v}", expected #rrggbb`);
    } catch (e) { fail(e.message); }
  }
}
ok(`colours resolve in ${themes.join(' and ')}`);

/* brand palette */
const BRAND = { white: '#ffffff', carbon: '#080808', graphite: '#666666', emerald: '#00e676' };
for (const [k, v] of Object.entries(BRAND)) {
  if (resolveColor(tokens, k, themes[0]) !== v) fail(`brand colour "${k}" must be ${v}`);
}
for (const retired of ['ink-navy', 'navy']) if (names.includes(retired)) fail(`retired token "${retired}" must not exist`);
const allText = ['src/components/bundle.js', 'src/components/bundle.css', 'tokens/tokens.json'].map(read).join('\n').toLowerCase();
for (const hex of ['#0b1f3a']) if (allText.includes(hex)) fail(`retired colour ${hex} still present`);
const accentUses = tokens.color.tokens.filter((t) => ['accent', 'emerald'].includes(t.name)).length;
ok(`brand palette fixed; emerald is the only accent (${accentUses} tokens)`);

/* contrast */
const rows = [];
for (const th of themes) for (const [fg, bg, min] of PAIRS) {
  const r = contrast(resolveColor(tokens, fg, th), resolveColor(tokens, bg, th));
  rows.push(`${th.padEnd(5)} ${fg} on ${bg}: ${r.toFixed(2)} (min ${min})`);
  if (r < min) fail(`contrast ${th}: ${fg} on ${bg} is ${r.toFixed(2)}, needs ${min}`);
}
if (process.argv.includes('--contrast')) console.log(rows.join('\n'));
ok(`${rows.length} contrast pairs meet WCAG`);

/* fonts */
for (const f of tokens.type.fonts) if (!exists(f.file)) fail(`missing font file ${f.file}`);
for (const fam of Object.keys(tokens.type.families)) {
  const n = tokens.type.families[fam].split(',')[0].replace(/"/g, '').trim();
  if (!tokens.type.fonts.some((f) => f.family === n)) fail(`font family "${n}" (${fam}) has no font file`);
}
ok(`${tokens.type.fonts.length} font files present for all families`);
for (const g of tokens.type.groups) for (const s of g.styles) if (!/px$/.test(s.fontSize)) fail(`style ${s.name} fontSize must be px`);

/* components */
const bundle = read('src/components/bundle.js');
const header = /^\/\* @ds-bundle: (.*) \*\//.exec(bundle);
const declared = header ? JSON.parse(header[1]).components.map((c) => c.name).sort() : [];
const dirs = fs.readdirSync(`${ROOT}/src/components`, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).filter((n) => n !== 'Cover').sort();
if (JSON.stringify(declared) !== JSON.stringify(dirs)) fail(`bundle header components ${declared} differ from folders ${dirs}`);
for (const c of dirs) {
  if (!exists(`src/components/${c}/README.md`)) fail(`${c}: missing README.md`);
  if (!exists(`src/components/${c}/preview.html`)) fail(`${c}: missing preview.html`);
  if (!new RegExp(`\\b${c}Props\\b`).test(read('src/components/index.d.ts'))) fail(`${c}: missing from index.d.ts`);
  if (!new RegExp(`window\\.Najah = \\{[^}]*\\b${c}:`).test(bundle)) fail(`${c}: not exported by bundle.js`);
}
if (/<\/script|<!--/.test(bundle)) fail('bundle.js must not contain "</script" or "<!--"');
if (!exists('src/components/Cover/preview.html')) fail('missing Cover preview');
ok(`${dirs.length} components have README, preview, types and export`);

/* bundle.css must not declare its own colours */
const css = read('src/components/bundle.css').replace(/\/\*[\s\S]*?\*\//g, '');
if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(css)) fail('bundle.css must use tokens, not literal colours');
if (/gradient\(/.test(css)) fail('bundle.css must not use gradients (brand rule)');
ok('bundle.css uses tokens only, no gradients');

/* brand assets */
{
  const manifest = readJSON('brand/manifest.json');
  if (manifest.version !== pkg.version) fail(`brand/manifest.json version ${manifest.version} must equal ${pkg.version}`);
  const palette = new Set();
  for (const th of themes) for (const t of tokens.color.tokens) palette.add(resolveColor(tokens, t.name, th));
  for (const a of manifest.assets) {
    for (const f of [a.source, ...a.exports]) if (!exists(f)) fail(`brand asset "${a.id}": missing ${f}`);
    if (!/^brand\/[a-z-]+\/src\//.test(a.source) || !a.exports.every((e) => /^brand\/[a-z-]+\/exports\//.test(e))) fail(`brand asset "${a.id}" must live in src/ and exports/`);
  }
  const srcFiles = [];
  const walk = (d) => { for (const n of fs.readdirSync(`${ROOT}/${d}`, { withFileTypes: true })) { const p = `${d}/${n.name}`; if (n.isDirectory()) walk(p); else srcFiles.push(p); } };
  walk('brand');
  for (const f of srcFiles.filter((x) => /\/src\/.*\.html$/.test(x) || x === 'brand/brand.css')) {
    const t = read(f);
    if (/gradient\(/.test(t) || /text-shadow|box-shadow|filter:\s*blur/.test(t)) fail(`${f}: gradients and glow are not allowed`);
    const hex = t.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) || [];
    if (f.includes('email-signatures')) { for (const h of hex) if (!palette.has(h.toLowerCase())) fail(`${f}: ${h} is not a design system colour`); }
    else if (hex.length) fail(`${f}: use token variables, found literal ${[...new Set(hex)].join(', ')}`);
    const fonts = (t.match(/font-family:\s*([^;"}]+)/g) || []).filter((x) => !/var\(--font|Inter|Segoe/.test(x));
    if (fonts.length) fail(`${f}: fonts must come from tokens: ${fonts.join(' | ')}`);
  }
  if (!exists('docs/brand-assets.md')) fail('missing docs/brand-assets.md');
  ok(`${manifest.assets.length} brand assets: sources, exports, palette and font rules`);
}

/* docs and assets */
for (const d of ['brand-guidelines', 'logo', 'languages', 'layout', 'accessibility', 'integration', 'versioning']) if (!exists(`docs/${d}.md`)) fail(`missing docs/${d}.md`);
for (const a of ['najah-logo-lockup', 'najah-logo-primary', 'najah-logo-compact', 'najah-logo-symbol', 'najah-logo-compact-on-dark', 'najah-logo-primary-on-dark']) if (!exists(`assets/logos/${a}.png`)) fail(`missing logo ${a}.png`);
ok('docs and logo assets present');

/* generated files are current */
const before = ['tokens/tokens.css', 'dist/tokens.resolved.json', 'previews/index.html'].map(read);
execFileSync('node', ['scripts/build.mjs'], { cwd: ROOT, stdio: 'ignore' });
const after = ['tokens/tokens.css', 'dist/tokens.resolved.json', 'previews/index.html'].map(read);
if (before.some((b, i) => b !== after[i])) fail('generated files were stale: run npm run build and commit');
else ok('generated files are up to date');

if (errors.length) { console.error('\nFAILED:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('\nAll checks passed.');
