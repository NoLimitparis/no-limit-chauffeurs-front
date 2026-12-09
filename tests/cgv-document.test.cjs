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
  assert.equal(terms.sections.length, 18);
  const original = fs.readFileSync(join(__dirname, '../public/legal', manifest.originalFilename));
  assert.equal(createHash('sha256').update(original).digest('hex'), manifest.originalSha256);
  const annex1 = terms.sections.find(s => s.title.startsWith('Annex 1.'));
  const annex2 = terms.sections.find(s => s.title.startsWith('Annex 2.'));
  assert.equal(annex1.blocks.find(b => b.headers).rows.length, 5);
  const overtime = annex2.blocks.find(b => b.headers?.[0] === 'City');
  assert.equal(overtime.rows.length, 22);
  assert.deepEqual(overtime.rows.find(row => row[0] === 'Paris'), ['Paris', '€52.50', '€62.50', '€72.50', '€100.00', '€155.00']);
  assert.deepEqual(overtime.rows.find(row => row[0] === 'London'), ['London', '€50.00', '€62.50', '€67.50', '€95.00', '€117.50']);
  assert.ok(terms.sections.find(s => s.title.startsWith('7.')).blocks.some(b => typeof b === 'string' && b.includes('Annex 1 to these Terms')));
  const article5 = terms.sections.find(s => s.title.startsWith('5.'));
  assert.ok(article5.blocks.some(b => typeof b === 'string' && b.startsWith('5.7. Additional costs.')));
  assert.ok(article5.blocks.some(b => b.list?.some(v => v.includes('additional costs under Article 5.7'))));
});
