import test from 'node:test';
import assert from 'node:assert/strict';
import { restoreParcelPins } from '../scripts/parcel-pins.mjs';

const row = fid => ({ properties: { fid, ADDRESS: 'Example' }, geometry: { type: 'Point', coordinates: [fid, 0] } });
test('match parcel IDs independent of order and keep existing PINs', () => {
  const zoning = [row(1), row(2)];
  const parcels = [row(2), row(1)];
  parcels[0].properties.PIN = '002';
  parcels[1].properties.PIN = null;
  restoreParcelPins(zoning, parcels);
  assert.deepEqual(zoning.map(f => f.properties.PIN), [null, '002']);
  restoreParcelPins(zoning, []);
  assert.equal(zoning[1].properties.PIN, '002');
});
test('reject ambiguous matches and geometry or address mismatches', () => {
  const donor = row(1);
  donor.properties.PIN = '001';
  assert.throws(() => restoreParcelPins([row(1)], [donor, donor]));
  assert.throws(() => restoreParcelPins([row(1), row(1)], [donor]));
  assert.throws(() => restoreParcelPins([{ ...row(1), geometry: row(2).geometry }], [donor]));
  donor.properties.ADDRESS = 'Different';
  assert.throws(() => restoreParcelPins([row(1)], [donor]));
});
