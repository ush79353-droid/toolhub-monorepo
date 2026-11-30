import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('..');
const live = JSON.parse(fs.readFileSync(path.join(root, 'brain/reports/_tmp-live70.json'), 'utf8'));
const idx = fs.readFileSync(path.join(root, 'frontend/src/tools/registry/index.ts'), 'utf8');

const map = {};
for (const r of live) {
  const k = r.componentKey;
  const re = new RegExp(
    String.raw`${k}:\s*lazyTool\(\(\)\s*=>[\s\S]*?import\('@/tools/calculators/([^'/]+)`,
  );
  const m = idx.match(re);
  map[r.slug] = m ? m[1] : null;
}
const missing = Object.entries(map).filter(([, d]) => !d);
console.log(JSON.stringify({ mapped: Object.keys(map).length, missingDirs: missing }, null, 2));
fs.writeFileSync(path.join(root, 'brain/reports/_tmp-slug-dirs.json'), JSON.stringify(map, null, 2));
