/**
 * Merge en.json structure + existing locale + native patches → complete locale files.
 * Run: node scripts/generate-locales.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { LOCALE_PATCHES } from './localeData.mjs';

const LOCALES = ['hi', 'ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'];
const en = JSON.parse(readFileSync('src/i18n/locales/en.json', 'utf8'));

function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  for (const key of Object.keys(source)) {
    const val = source[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      deepMerge(target[key], val);
    } else {
      target[key] = val;
    }
  }
  return target;
}

const EXEMPT_PREFIXES = ['languages.'];

function flat(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, path, out);
    else out[path] = v;
  }
  return out;
}

for (const locale of LOCALES) {
  const existing = JSON.parse(readFileSync(`src/i18n/locales/${locale}.json`, 'utf8'));
  const merged = structuredClone(en);
  deepMerge(merged, existing);
  deepMerge(merged, LOCALE_PATCHES[locale] || {});

  const enFlat = flat(en);
  const mergedFlat = flat(merged);
  let englishLeft = 0;
  for (const [path, val] of Object.entries(mergedFlat)) {
    if (EXEMPT_PREFIXES.some(p => path.startsWith(p))) continue;
    if (typeof val === 'string' && enFlat[path] === val && path !== 'app.name') englishLeft++;
  }

  writeFileSync(`src/i18n/locales/${locale}.json`, `${JSON.stringify(merged, null, 2)}\n`);
  console.log(`${locale}: wrote ${Object.keys(mergedFlat).length} keys (${englishLeft} still match en)`);
}
