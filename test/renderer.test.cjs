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
const api = runInNewContext(`${renderer}\n({makeField, baseView, createFpsMeter})`, { Math });
const { makeField, baseView, createFpsMeter } = api;

test('FPS counts complete intervals, including slow frames, but not pauses', () => {
  const sample = createFpsMeter();
  assert.equal(sample(0), null);
  for (let t = 50; t < 500; t += 50) assert.equal(sample(t), null);
  assert.equal(sample(500), 20);
  for (const t of [510, 540, 650, 750]) assert.equal(sample(t), null);
  assert.equal(sample(1000), 10);
  assert.equal(sample(1100), null);
  assert.equal(sample(90000, true), null);
  assert.equal(sample(90500), 2);
});

test('page is self-contained and only paints text', () => {
  assert.doesNotMatch(page, /<(?:img|video|audio|source|iframe|svg|link)\b|\bsrc=|\bfetch\(/i);
  assert.match(page, /ctx\.fillText\(/);
  assert.doesNotMatch(page, /ctx\.(?:drawImage|putImageData|fillRect|stroke|fill)\(/);
});

test('animation is deterministic and uses printable ASCII', () => {
  const field = makeField(144, 44, 0.5, baseView(72 / 44));
  field.frame(0);
  const first = Buffer.from(field.codes);
  assert.ok(new Set(first).size > 10);
  field.frame(0.75);
  assert.ok(!first.equals(field.codes));
  field.frame(0);
  assert.ok(first.equals(field.codes));
  for (const [w, h] of [[1, 1], [3, 8], [80, 24], [119, 180], [240, 90]]) {
    for (const tilt of [0.065, 0.144, 1.54]) {
      const grid = makeField(w, h, 0.5, {tilt, bank: 0.37});
      for (const t of [0, 3.14, 90000]) {
        grid.frame(t);
        assert.equal(grid.codes.length, w * h);
        assert.ok(grid.codes.every(c => c >= 32 && c <= 126));
        assert.ok(grid.ink.every(k => k < 28));
      }
    }
  }
});
