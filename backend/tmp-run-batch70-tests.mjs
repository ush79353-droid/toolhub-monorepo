import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve('..');
const live = JSON.parse(fs.readFileSync(path.join(root, 'brain/reports/_tmp-live70.json'), 'utf8'));
const dirs = JSON.parse(fs.readFileSync(path.join(root, 'brain/reports/_tmp-slug-dirs.json'), 'utf8'));
const tsx = path.join(root, 'backend/node_modules/.bin/tsx.cmd');

const results = [];
let pass = 0;
let fail = 0;
let missing = 0;
const cache = new Map();

for (const r of live) {
  const dir = dirs[r.slug];
  if (!dir) {
    missing++;
    results.push({ slug: r.slug, status: 'DIR_UNKNOWN' });
    continue;
  }
  let testFile = path.join(root, 'frontend/src/tools/calculators', dir, 'calculation.test.ts');
  if (!fs.existsSync(testFile) && dir.startsWith('vaccine-queue')) {
    testFile = path.join(root, 'frontend/src/tools/calculators/vaccine-queue-archive/calculation.test.ts');
  }
  if (!fs.existsSync(testFile)) {
    missing++;
    results.push({ slug: r.slug, key: r.componentKey, dir, status: 'NO_TEST_FILE' });
    continue;
  }
  if (cache.has(testFile)) {
    const status = cache.get(testFile);
    results.push({ slug: r.slug, key: r.componentKey, dir, status, shared: true });
    if (status === 'PASS') pass++;
    else fail++;
    continue;
  }
  const proc = spawnSync(tsx, [testFile], {
    cwd: path.join(root, 'frontend'),
    encoding: 'utf8',
    shell: true,
    timeout: 60000,
  });
  const status = proc.status === 0 ? 'PASS' : 'FAIL';
  cache.set(testFile, status);
  if (status === 'PASS') {
    pass++;
    results.push({ slug: r.slug, key: r.componentKey, dir, status });
  } else {
    fail++;
    const err = ((proc.stderr || '') + (proc.stdout || '')).split(/\r?\n/).filter(Boolean).slice(-12).join(' | ');
    results.push({ slug: r.slug, key: r.componentKey, dir, status, err });
  }
}

const out = {
  total: live.length,
  pass,
  fail,
  missing,
  uniqueTestFiles: cache.size,
  failures: results.filter((x) => x.status !== 'PASS'),
};
fs.writeFileSync(path.join(root, 'brain/reports/_tmp-batch70-tests.json'), JSON.stringify({ ...out, results }, null, 2));
console.log(JSON.stringify(out, null, 2));
process.exit(fail > 0 || missing > 0 ? 1 : 0);
