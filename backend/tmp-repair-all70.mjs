import fs from 'node:fs';
import path from 'node:path';
import { connectDB, disconnectDB } from './src/config/database.ts';
import { Tool } from './src/modules/tools/tool.model.ts';

const csvPath = path.resolve('../brain/reports/OMEGA-70-TOOL-BATCH-VERIFICATION.csv');
const text = fs.readFileSync(csvPath, 'utf8');
const lines = text.trim().split(/\r?\n/).slice(1);
function parseRow(line) {
  const cols = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { q = !q; continue; }
    if (c === ',' && !q) { cols.push(cur); cur = ''; continue; }
    cur += c;
  }
  cols.push(cur);
  return cols;
}

const rows = lines.map(parseRow).map((c) => ({
  calculator: c[0],
  slug: c[1],
  mongo_id: c[11],
  audit_status: c[20],
  audit_issues: c[21],
}));

await connectDB();
const ids = rows.map((r) => r.mongo_id).filter(Boolean);
const docs = await Tool.find({ _id: { $in: ids } })
  .select('name slug componentKey isDeveloped isActive indexable category pillar subPillar')
  .lean();
const byId = new Map(docs.map((d) => [String(d._id), d]));

let developedTrue = 0;
let activeUndeveloped = 0;
let indexableTrue = 0;
let missing = 0;
let keyEmpty = 0;
const out = [];
for (const r of rows) {
  const d = byId.get(r.mongo_id);
  if (!d) {
    missing++;
    out.push({ ...r, live: 'MISSING' });
    continue;
  }
  if (d.isDeveloped === true) developedTrue++;
  if (d.isActive === true && d.isDeveloped !== true) activeUndeveloped++;
  if (d.indexable === true) indexableTrue++;
  if (!d.componentKey) keyEmpty++;
  out.push({
    calculator: r.calculator,
    slug: d.slug,
    mongo_id: r.mongo_id,
    componentKey: d.componentKey,
    name: d.name,
    isDeveloped: d.isDeveloped,
    isActive: d.isActive,
    indexable: d.indexable,
    audit_status: r.audit_status,
    active_while_undeveloped: d.isActive === true && d.isDeveloped !== true,
  });
}

const warningSlugs = rows.filter((r) => r.audit_status === 'PASS_WITH_WARNINGS').map((r) => r.slug);
const failSlugs = rows.filter((r) => r.audit_status === 'FAIL').map((r) => r.slug);

console.log(JSON.stringify({
  total: rows.length,
  found: docs.length,
  missing,
  developedTrue,
  activeUndeveloped,
  indexableTrue,
  keyEmpty,
  warningCount: warningSlugs.length,
  failCountWas: failSlugs.length,
  stillActiveUndeveloped: out.filter((x) => x.active_while_undeveloped).map((x) => x.slug),
  notDeveloped: out.filter((x) => x.isDeveloped !== true).map((x) => ({ slug: x.slug, isActive: x.isActive, isDeveloped: x.isDeveloped })),
}, null, 2));

fs.writeFileSync(path.resolve('../brain/reports/_tmp-live70.json'), JSON.stringify(out, null, 2));
await disconnectDB();
process.exit(0);
