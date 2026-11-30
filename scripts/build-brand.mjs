// Renders brand/*/src templates into brand/*/exports (PDF + PNG + signature HTML).
// Needs Playwright (Chromium). Usage: node scripts/build-brand.mjs   (set PLAYWRIGHT_MODULE to a path if not installed)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ROOT, readJSON } from './lib.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const B = (...p) => path.join(ROOT, 'brand', ...p);
const { company, people } = readJSON('brand/people/people.json');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in vars)) throw new Error(`template variable {{${k}}} has no value`);
  return vars[k];
});
const base = { ...Object.fromEntries(Object.entries(company).map(([k, v]) => [k, esc(v)])), legalEn: esc(company.legalEn), legalAr: company.legalAr };

function cardTicks() {
  let s = '';
  for (let i = 0, y = 12; y < 600; i++, y += 24) {
    const major = i % 5 === 0, c = Math.abs(y - 300) < 12;
    const len = major ? 24 : 14;
    if (c) continue;
    const cls = major ? 'tick-major' : 'tick';
    s += `<line class="${cls}" x1="12" x2="${12 + len}" y1="${y}" y2="${y}"/><line class="${cls}" x1="${296 - len}" x2="296" y1="${y}" y2="${y}"/>`;
  }
  return s + '<line class="tick-centre" x1="12" x2="44" y1="300" y2="300"/><line class="tick-centre" x1="264" x2="296" y1="300" y2="300"/>';
}

const browser = await chromium.launch();
const jobs = [];
async function render({ srcFile, html, w, h, out, pdf = true, png = true, scale = 2 }) {
  const tmp = path.join(path.dirname(srcFile), `.render-${path.basename(out)}.html`);
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.goto('file://' + tmp); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150);
  if (png) await page.screenshot({ path: out + '.png', clip: { x: 0, y: 0, width: w, height: h } });
  if (pdf) await page.pdf({ path: out + '.pdf', width: `${w}px`, height: `${h}px`, printBackground: true, pageRanges: '1' });
  await page.close(); fs.unlinkSync(tmp); jobs.push(path.relative(ROOT, out));
}
const rd = (p) => fs.readFileSync(p, 'utf8');

/* business cards */
{
  const d = B('business-cards'), front = path.join(d, 'src/front.html'), back = path.join(d, 'src/back.html');
  await render({ srcFile: front, html: fill(rd(front), { ...base, ticks: cardTicks() }), w: 1050, h: 600, out: path.join(d, 'exports/card-front') });
  for (const p of people) await render({ srcFile: back, w: 1050, h: 600, out: path.join(d, `exports/card-back-${p.id}`),
    html: fill(rd(back), { ...base, name: esc(p.name), title: esc(p.title), phone: esc(p.phone), email: esc(p.email) }) });
}
/* email signatures */
{
  const d = B('email-signatures'), tpl = rd(path.join(d, 'src/signature.template.html'));
  const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(d, 'src/assets', f)).toString('base64');
  for (const p of people) {
    const vars = { ...base, name: esc(p.name), titleHtml: esc(p.title), phone: esc(p.phone), telHref: p.phone.replace(/\s/g, ''), email: esc(p.email), logo: b64('logo-280x76.png'), qr: b64(`qr-${p.id}-192.png`) };
    fs.writeFileSync(path.join(d, `exports/signature-${p.id}.html`), fill(tpl, vars));
    fs.writeFileSync(path.join(d, `exports/signature-${p.id}.txt`), `${p.name}\n${p.title}\n${p.phone}\n${p.email}\n${company.web} / ${company.location}\n`);
    const page = await browser.newPage({ viewport: { width: 560, height: 220 }, deviceScaleFactor: 2 });
    await page.goto('file://' + path.join(d, `exports/signature-${p.id}.html`)); await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(d, `exports/signature-${p.id}-preview.png`) }); await page.close();
    jobs.push(`brand/email-signatures/exports/signature-${p.id}.html`);
  }
}
/* stationery */
{
  const d = B('stationery'), l = path.join(d, 'src/letterhead.html'), e = path.join(d, 'src/envelope.html');
  await render({ srcFile: l, html: fill(rd(l), base), w: 794, h: 1123, out: path.join(d, 'exports/letterhead-a4') });
  await render({ srcFile: e, html: fill(rd(e), base), w: 832, h: 416, out: path.join(d, 'exports/envelope-dl') });
}
/* presentation: one PDF, one PNG per slide */
{
  const d = B('presentations'), s = path.join(d, 'src/deck.html'), tmp = path.join(d, 'src/.render-deck.html');
  fs.writeFileSync(tmp, fill(rd(s), base));
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file://' + tmp); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) await slides[i].screenshot({ path: path.join(d, `exports/slide-${String(i + 1).padStart(2, '0')}.png`) });
  await page.pdf({ path: path.join(d, 'exports/najah-ai-deck-template.pdf'), width: '1920px', height: '1080px', printBackground: true });
  await page.close(); fs.unlinkSync(tmp); jobs.push('brand/presentations/exports (' + slides.length + ' slides)');
}
/* marketing */
{
  const d = B('marketing');
  for (const [f, w, h] of [['avatar', 1080, 1080], ['linkedin-cover', 1584, 396], ['og-image', 1200, 630]]) {
    const s = path.join(d, `src/${f}.html`);
    await render({ srcFile: s, html: fill(rd(s), base), w, h, out: path.join(d, `exports/${f}`), pdf: false, scale: 1 });
  }
}
await browser.close();
console.log('rendered:\n  ' + jobs.join('\n  '));
