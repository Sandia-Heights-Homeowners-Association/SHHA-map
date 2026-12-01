import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const sandbox = { window: {} };
runInNewContext(await readFile(new URL('../assets/shha-layer-tools.js', import.meta.url), 'utf8'), sandbox);
const { indexAddresses, matchAddresses } = sandbox.window.ShhaLayerTools;
const parcel = (label, geometry = {}) => ({ get: () => label, getGeometry: () => geometry });
const labels = (index, query) => Array.from(matchAddresses(index, query), match => match.label);

test('address search ranks the exact number and handles street names, abbreviations and quadrant', () => {
  const index = indexAddresses([parcel('128 EXAMPLE LA NE'), parcel('12 EXAMPLE LA NE'), parcel('12 SAMPLE DR NE')]);
  assert.deepEqual(labels(index, '12'), ['12 EXAMPLE LA NE', '12 SAMPLE DR NE', '128 EXAMPLE LA NE']);
  assert.deepEqual(labels(index, '12  Example lane, N.E.'), ['12 EXAMPLE LA NE']);
  assert.deepEqual(labels(index, 'exam'), ['12 EXAMPLE LA NE', '128 EXAMPLE LA NE']);
  assert.deepEqual(labels(index, 'unmapped street'), []);
});

test('unit searches ignore optional quadrant and unit label but preserve distinct units', () => {
  const index = indexAddresses([parcel('12 EXAMPLE LA NE 2'), parcel('12 EXAMPLE LA NE 20')]);
  assert.deepEqual(labels(index, '12 Example Ln apt. 20'), ['12 EXAMPLE LA NE 20']);
  assert.deepEqual(labels(index, '12 Example Ln #2'), ['12 EXAMPLE LA NE 2', '12 EXAMPLE LA NE 20']);
});

test('repeated addresses locate all their parcels and skip placeholders or missing geometry', () => {
  const first = parcel('12 EXAMPLE LA NE');
  const second = parcel('12 Example Lane NE');
  const index = indexAddresses([first, second, parcel('0'), parcel(null), parcel('14 EXAMPLE LA NE', null)]);
  assert.equal(index.length, 1);
  assert.deepEqual(Array.from(matchAddresses(index, '12')[0].features), [first, second]);
  assert.deepEqual(labels(index, '0'), []);
});
