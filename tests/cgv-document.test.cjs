const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
const terms = require('../src/app/lib/legal/cgv-v3-en.json');
const manifest = require('../src/app/lib/legal/cgv-version.json');

test('HTML version and downloadable PDF match the submitted acceptance manifest', () => {
  assert.equal(manifest.version, terms.version + '-' + terms.effectiveDate);
  assert.equal(manifest.effectiveDate, terms.effectiveDate);
  const pdf = fs.readFileSync(join(__dirname, '../public/legal', manifest.filename));
  assert.equal(createHash('sha256').update(pdf).digest('hex'), manifest.sha256);
  assert.equal(terms.sections.length, 16);
});
