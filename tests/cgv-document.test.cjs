const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
const terms = require('../src/app/lib/legal/cgv-v3-en.json');
const manifest = require('../src/app/lib/legal/cgv-version.json');

test('HTML version and downloadable PDF match the submitted acceptance manifest', () => {
  assert.equal(manifest.version, [terms.version, terms.effectiveDate, terms.revision].filter(Boolean).join('-'));
  assert.equal(manifest.effectiveDate, terms.effectiveDate);
  const pdf = fs.readFileSync(join(__dirname, '../public/legal', manifest.filename));
  assert.equal(createHash('sha256').update(pdf).digest('hex'), manifest.sha256);
  assert.equal(terms.sections.length, 16);
  assert.ok(!terms.sections.some(s => s.title.startsWith('Annex')), 'rates now live in the published rate card');
  const article7 = terms.sections.find(s => s.title.startsWith('7.'));
  assert.ok(article7.blocks.some(b => typeof b === 'string' && b.includes('€52.50 for an E-Class and €155 for a Maybach')));
  const article5 = terms.sections.find(s => s.title.startsWith('5.'));
  assert.ok(article5.blocks.some(b => typeof b === 'string' && b.startsWith('5.7. Incidental costs.')));
  const waiting = terms.sections.find(s => s.title.startsWith('6.')).blocks.find(b => b.headers?.[0] === 'Pick-up location');
  assert.equal(waiting.rows.length, 3);
  assert.equal(terms.sections.find(s => s.title.startsWith('9.')).blocks.find(b => b.headers).rows.length, 3);
});
