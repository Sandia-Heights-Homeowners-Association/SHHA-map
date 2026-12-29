import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile, access } from 'node:fs/promises';
import { basename, dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { filesUnder, layerManifest, loadPolicy, omittedFields, parseLayer, validateProperties } from './map-files.mjs';
import { checkMap } from './check-map.mjs';
import { restoreParcelPins } from './parcel-pins.mjs';
import { attachCategories } from './category-metadata.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2];
if (!input) throw new Error('Usage: npm run import -- "/path/to/qgis2web-export"');
const source = resolve(input);
const site = join(root, 'site');
if (source === site || source.startsWith(site + sep)) {
  throw new Error('Export outside site/ so the last published version is preserved until validation passes.');
}
const policy = await loadPolicy(root);
const staging = await mkdtemp(join(root, '.import-'));
let count = 0;
try {
  // Copy only web assets. Original GIS files and unrelated files never enter Git.
  await mkdir(join(staging, 'site'));
  const candidate = join(staging, 'site');
  await cp(join(source, 'index.html'), join(candidate, 'index.html'));
  const folders = ['resources', 'layers', 'styles'];
  for (const optional of ['webfonts', 'custom_code']) {
    try { await access(join(source, optional)); folders.push(optional); } catch {}
  }
  for (const folder of folders) {
    const assets = await filesUnder(join(source, folder));
    const extensions = new Set(['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.woff', '.woff2', '.ttf', '.eot']);
    for (const path of assets) {
      if (basename(path) === '.DS_Store') continue;
      if (!extensions.has(extname(path).toLowerCase()) && !path.endsWith('.js.map')) {
        throw new Error('Unexpected non-web file in export; import stopped.');
      }
    }
    await cp(join(source, folder), join(candidate, folder), {
      // The exporter manifest describes the original, unsanitized files.
      recursive: true, filter: path => basename(path) !== '.DS_Store' && path !== join(source, layerManifest)
    });
  }
  // qgis2web emits unchecked string searches for nullable attributes in LIKE rules.
  const expressions = join(candidate, 'resources/qgis2web_expressions.js');
  if ((await filesUnder(join(candidate, 'resources'))).includes(expressions)) {
    const original = await readFile(expressions, 'utf8');
    const safe = original.replace(/feature\.get\(('[^'\r\n]+'|"[^"\r\n]+")\)\.indexOf\(/g,
      "String(feature.get($1) ?? '').indexOf(");
    if (safe !== original) await writeFile(expressions, safe);
  }
  const layerFiles = await filesUnder(join(candidate, 'layers'));
  for (const path of layerFiles) {
    if (!path.endsWith('.js')) continue;
    const layer = parseLayer(await readFile(path, 'utf8'), basename(path));
    if (!layer) {
      if (basename(path) !== 'layers.js') throw new Error(`Unrecognized layer data format in ${basename(path)}.`);
      continue;
    }
    for (const feature of layer.data.features) {
      for (const field of omittedFields) delete feature.properties[field];
    }
    if (layer.layer === 'SandiaHeightsParcelsCountyZoning') {
      const donor = layerFiles.find(file => /^SandiaHeightsParcelsUndevelopedParcels_\d+\.js$/.test(basename(file)));
      const parcels = donor && parseLayer(await readFile(donor, 'utf8'), basename(donor));
      restoreParcelPins(layer.data.features, parcels?.data.features || []);
    }
    validateProperties(layer, policy, basename(path));
    await writeFile(path, `var ${layer.variable} = ${JSON.stringify(layer.data)};\n`);
    count++;
  }
  let html = await readFile(join(candidate, 'index.html'), 'utf8');
  // Apply the same road widths to fresh exports regardless of QGIS layer order.
  for (const path of await filesUnder(join(candidate, 'styles'))) {
    const match = /^(RoadsandStreetsSpeedLimits|RoadsandStreets|RoadSigns)_\d+_style\.js$/.exec(basename(path));
    if (!match) continue;
    const style = await readFile(path, 'utf8');
    if (match[1] === 'RoadSigns') {
      // The map toolbar supplies the signs and their legend. Some exports
      // supply an invalid empty style and reference missing NO OUTLET PNGs.
      await writeFile(path, style.replace(/(var style_RoadSigns_\d+\s*=\s*)'';/, '$1undefined;'));
      const config = join(candidate, 'layers/layers.js');
      const source = await readFile(config, 'utf8');
      await writeFile(config, source.replace(/<img src="styles\/legend\/RoadSigns_\d+_\d+\.png" \/> (?=NO OUTLET)/gi, ''));
    } else {
      const divisor = match[1] === 'RoadsandStreets' ? 3 : 2;
      await writeFile(path, style.replace(/(new ol\.style\.Stroke\(\{[^}]*?\bwidth:\s*)([\d.]+)(?=\s*\})/g,
        (_, prefix, width) => prefix + Number(width) / divisor));
    }
  }
  await attachCategories(candidate);
  const cssVersion = createHash('sha256').update(await readFile(join(root, 'assets/shha-map.css'))).digest('hex').slice(0, 12);
  const jsVersion = createHash('sha256').update(await readFile(join(root, 'assets/shha-map.js'))).digest('hex').slice(0, 12);
  const toolsVersion = createHash('sha256').update(await readFile(join(root, 'assets/shha-layer-tools.js'))).digest('hex').slice(0, 12);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Sandia Heights Neighborhood Map | SHHA</title>');
  html = html.replace(/<meta\s+name="viewport"[^>]*>/i,
    '<meta name="viewport" content="width=device-width, initial-scale=1">');
  html = html.replace(/<\/head>/i, `    <link rel="icon" type="image/svg+xml" href="shha-map.svg">\n    <link rel="stylesheet" href="shha-map.css?v=${cssVersion}">\n    </head>`);
  html = html.replace(/<\/body>/i, `        <script src="shha-layer-tools.js?v=${toolsVersion}"></script>\n        <script src="shha-map.js?v=${jsVersion}"></script>\n    </body>`);
  await writeFile(join(candidate, 'index.html'), html);
  await cp(join(root, 'assets/shha-map.css'), join(candidate, 'shha-map.css'));
  await cp(join(root, 'assets/shha-map.js'), join(candidate, 'shha-map.js'));
  await cp(join(root, 'assets/shha-layer-tools.js'), join(candidate, 'shha-layer-tools.js'));
  await cp(join(root, 'assets/shha-map.svg'), join(candidate, 'shha-map.svg'));
  await writeFile(join(candidate, '.nojekyll'), '');
  await checkMap(candidate, policy);
  // Replace the whole export, so deleted features/assets cannot linger.
  const previous = join(staging, 'previous');
  await rename(site, previous);
  try { await rename(candidate, site); }
  catch (error) { await rename(previous, site); throw error; }
  console.log(`Imported ${count} public layers. Original export unchanged. Review Git changes before pushing.`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
