import test from 'node:test';
import assert from 'node:assert/strict';
import { access, cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { checkMap } from '../scripts/check-map.mjs';

test('qgis2web manifest is optional metadata and stays out of public imports', async t => {
  const root = await mkdtemp(join(tmpdir(), 'map-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const name of ['scripts', 'assets', 'public-fields.json']) {
    await cp(new URL('../' + name, import.meta.url), join(root, name), { recursive: true });
  }
  const site = join(root, 'site');
  const source = join(root, 'export');
  await mkdir(site);
  for (const folder of ['resources', 'styles', 'layers', 'webfonts']) {
    await mkdir(join(source, folder), { recursive: true });
  }
  await writeFile(join(source, 'index.html'), '<head></head><body></body>');
  await writeFile(join(source, 'webfonts/fa-solid-900.woff2'), '');
  await writeFile(join(source, 'layers/layers.js'), '');
  const manifest = 'window.OGIS_LAYER_MANIFEST = {"version":1};';
  await writeFile(join(source, 'layers/layers_manifest.js'), manifest);
  await assert.rejects(checkMap(source, {}), /No exported layers/);
  await writeFile(join(source, 'layers/Trees_1.js'), 'var json_Trees_1 = {"type":"FeatureCollection","features":[]};');
  await checkMap(source, { Trees: [] });
  execFileSync(process.execPath, [join(root, 'scripts/import-map.mjs'), source]);
  await assert.rejects(access(join(site, 'layers/layers_manifest.js')), { code: 'ENOENT' });
  await writeFile(join(site, 'layers/other.js'), manifest);
  await assert.rejects(checkMap(site, { Trees: [] }), /Unrecognized layer/);
});
