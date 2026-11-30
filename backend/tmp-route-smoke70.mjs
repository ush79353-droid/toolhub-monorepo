import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('..');
const live = JSON.parse(fs.readFileSync(path.join(root, 'brain/reports/_tmp-live70.json'), 'utf8'));
const base = process.env.SMOKE_BASE || 'http://localhost:3000';

const results = [];
let pass = 0;
let fail = 0;
let blocked = 0;

for (const r of live) {
  const url = `${base}/tools/${r.slug}`;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    const text = await res.text();
    const status = res.status;
    const hasNotFound =
      /This page could not be found/i.test(text) ||
      /Application error/i.test(text) ||
      (status === 404);
    const hasCalcShell =
      /calculator|Calculate|results|omega/i.test(text) || text.length > 2000;
    let routeStatus = 'FAIL_ROUTE';
    if (status >= 500) routeStatus = 'FAIL_ROUTE';
    else if (hasNotFound) routeStatus = 'FAIL_ROUTE';
    else if (status === 200 && hasCalcShell) routeStatus = 'PASS_ROUTE';
    else if (status === 200) routeStatus = 'PASS_ROUTE';
    else routeStatus = 'FAIL_ROUTE';

    if (routeStatus === 'PASS_ROUTE') pass++;
    else fail++;
    results.push({
      slug: r.slug,
      status,
      routeStatus,
      bytes: text.length,
      isActive: r.isActive,
      componentKey: r.componentKey,
    });
  } catch (e) {
    blocked++;
    results.push({
      slug: r.slug,
      routeStatus: 'BLOCKED_ENVIRONMENT',
      error: String(e?.message || e),
    });
  }
}

const out = { base, total: live.length, pass, fail, blocked, failures: results.filter((x) => x.routeStatus !== 'PASS_ROUTE') };
fs.writeFileSync(path.join(root, 'brain/reports/_tmp-route-smoke70.json'), JSON.stringify({ ...out, results }, null, 2));
console.log(JSON.stringify(out, null, 2));
process.exit(fail > 0 || blocked > 0 ? 1 : 0);
