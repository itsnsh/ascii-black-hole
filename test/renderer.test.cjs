'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const root = join(__dirname, '..');
const page = readFileSync(join(root, 'docs/index.html'), 'utf8');
const renderer = page.match(/<script id="renderer">([\s\S]*?)<\/script>/)?.[1];
assert.ok(renderer, 'The standalone page should contain the renderer');
const { makeField, baseView } = runInNewContext(`${renderer}\n({makeField, baseView})`, { Math });

test('page is self-contained and only paints text', () => {
  assert.doesNotMatch(page, /<(?:img|video|audio|source|iframe|svg|link)\b|\bsrc=|\bfetch\(/i);
  assert.match(page, /ctx\.fillText\(/);
  assert.doesNotMatch(page, /ctx\.(?:drawImage|putImageData|fillRect|stroke|fill)\(/);
});

test('the disk extends beyond the ring and keeps the central shadow', () => {
  const field = makeField(144, 44, 0.5, baseView(72 / 44));
  field.frame();
  assert.equal(field.codes[22 * 144 + 72], 32);
  assert.ok(field.ink.some(k => k >= 24));
  assert.ok(field.ink.filter(k => k > 4 && k < 24).length > 400);
  assert.ok(field.codes.every(c => c >= 32 && c <= 126));
});
