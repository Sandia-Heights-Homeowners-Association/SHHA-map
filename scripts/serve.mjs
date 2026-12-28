import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, relative, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { filesUnder } from './map-files.mjs';

const root = fileURLToPath(new URL('../site/', import.meta.url));
const types = {
  '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.woff': 'font/woff'
};
const paths = new Set((await filesUnder(root)).map(path => relative(root, path).split(sep).join('/')));
createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(req.url.split('?')[0].slice(1)) || 'index.html';
    if (!paths.has(name)) return res.writeHead(404).end();
    const type = types[extname(name)] || 'application/octet-stream';
    let data = await readFile(join(root, name));
    if (type.startsWith('text/') && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      data = gzipSync(data, { level: 1 });
      res.setHeader('Content-Encoding', 'gzip');
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': data.length, 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(8765, '127.0.0.1', () => console.log('http://127.0.0.1:8765/'));
