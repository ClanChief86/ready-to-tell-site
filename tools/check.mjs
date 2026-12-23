#!/usr/bin/env node
/* Checks the repo against DESIGN.md. Run: node tools/check.mjs
   Nothing to install. It only reads files. */
import { readFileSync as read, readdirSync as ls, statSync as stat, existsSync as has } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = p => read(join(root, p), 'utf8');
const problems = [], bad = m => problems.push(m);

const js = file('animations/rtt.js'), css = file('preview/preview.css');
const design = file('DESIGN.md'), handover = file('HANDOVER.md'), plan = file('docs/site-plan.md');

/* 1. Only colors written down in DESIGN.md */
const full = h => (h = h.toUpperCase()).length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h;
const colors = t => new Set((t.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/ig) || []).map(full));
const allowed = colors(design);
for (const [name, text] of [['animations/rtt.js', js], ['preview/preview.css', css]])
  for (const c of colors(text)) if (!allowed.has(c)) bad(`${name} uses ${c}, which isn't in DESIGN.md. Use one of the eight colors.`);

/* 2. Every section name is written down everywhere it should be */
const names = js.match(/s\.id\.match\(\/\^\(([^)]+)\)/)?.[1].split('|') ?? [];
if (!names.length) bad('Could not find the list of section names in animations/rtt.js.');
const guide = file('preview/design-guide.html');
for (const n of names) {
  if (!design.includes('`' + n + '`')) bad(`"${n}" is missing from the table in DESIGN.md.`);
  if (!new RegExp('`' + n + '(-1)?`').test(handover)) bad(`"${n}" is missing from the table in HANDOVER.md.`);
  if (n !== 'walk' && !guide.includes(`id="${n}"`)) bad(`"${n}" is missing from preview/design-guide.html.`);
}

/* 3. The animation file stays simple and safe */
if (/\bimport\s|\brequire\(|https?:\/\/(?!www\.w3\.org)/.test(js)) bad('animations/rtt.js loads something from outside. Keep it to one plain file.');
if (/\.innerHTML|\.outerHTML/.test(js)) bad('animations/rtt.js rewrites page HTML. Grant\'s words must stay in Squarespace.');
if (!js.includes('prefers-reduced-motion')) bad('Reduced motion support is gone from animations/rtt.js.');
for (const m of js.matchAll(/^function (\w+)\(section[s]?\) \{([\s\S]*?)^\}/gm))
  if (!/calm|hold\(|arrive\(/.test(m[2])) bad(`The "${m[1]}" motion doesn't handle reduced motion (calm).`);

/* 4. Picture counts and weight */
const count = k => +js.match(new RegExp(k + ':\\s*(\\d+)'))[1];
for (const [dir, key, limit] of [['wide', 'wideFrames', 3.2], ['phone', 'phoneFrames', 1]]) {
  const d = join(root, 'animations/walk', dir), all = ls(d), mb = all.reduce((n, f) => n + stat(join(d, f)).size, 0) / 1e6;
  if (all.length !== count(key)) bad(`animations/walk/${dir} has ${all.length} pictures but ${key} says ${count(key)}.`);
  if (mb > limit) bad(`animations/walk/${dir} is ${mb.toFixed(1)} MB. Keep it under ${limit} MB.`);
}

/* 5. Preview pages */
const pages = ls(join(root, 'preview')).filter(f => f.endsWith('.html'));
for (const p of pages) {
  const h = file('preview/' + p), say = m => bad(`preview/${p}: ${m}`);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (p !== 'design-guide.html' && h1 !== 1) say(`has ${h1} Heading 1s. It needs exactly one.`);
  const ids = [...h.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
  for (const i of ids) if (!names.includes(i.replace(/-\d+$/, ''))) say(`section name "${i}" isn't one the code knows.`);
  if (new Set(ids).size !== ids.length) say('uses the same section name twice. Add a number, like rise-2.');
  if (/<a\b[^>]*href="[^"]+\.(mp4|mov|m4v)/i.test(h)) say('links out to a film file. Films play on the page, in a Video block.');
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/alt="[^"]+"/.test(m[0])) say('has a picture with no alt text.');
  for (const m of h.matchAll(/(?:href|src)="([^"#:]+)"/g)) if (!has(join(root, 'preview', m[1]))) say(`points to ${m[1]}, which doesn't exist.`);
  if (p !== 'design-guide.html' && !plan.includes(`preview/${p}`)) say('isn\'t listed in docs/site-plan.md.');
  const kinds = new Set(ids.map(i => i.replace(/-\d+$/, '')).filter(i => i !== 'rise'));
  if (!['index.html', 'design-guide.html'].includes(p) && kinds.size > 5) say(`uses ${kinds.size} kinds of motion. Keep it to 5.`);
}

if (problems.length) { console.log(`Found ${problems.length} thing${problems.length > 1 ? 's' : ''} to fix:\n`); problems.forEach(m => console.log(' - ' + m)); process.exit(1); }
console.log(`All good. ${names.length} motions, ${pages.length} preview pages, everything matches DESIGN.md.`);
