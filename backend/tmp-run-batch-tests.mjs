/**
 * Run calculation.test.ts for all 70-batch calculator dirs that have one.
 * Temp script — delete after use.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = 'D:/Project/ToolHub';
const CALC = path.join(ROOT, 'frontend/src/tools/calculators');
const CSV = path.join(ROOT, 'brain/reports/OMEGA-70-TOOL-BATCH-VERIFICATION.csv');

// slug → likely dir heuristics from prior work
const DIR_BY_SLUG = {
  '2020-vision-calculator-for-2020': 'vision-2020',
  'apache-ii-calculator': 'apache-ii',
  'apgar-score-calculator': 'apgar-score',
  'adjusted-age-calculator': 'adjusted-age',
  'alvarado-score-calculator': 'alvarado-score',
  'baby-eye-color-calculator': 'baby-eye-color',
  'baby-formula-calculator': 'baby-formula',
  'babys-milk-intake-calculator': 'babys-milk-intake',
  'bidens-vaccine-plan-calculator': 'bidens-vaccine-plan',
  'covid-19-mortality-risk-calculator': 'covid19-mortality-risk',
  'covid-19-vaccine-production-calculator': 'covid19-vaccine-production',
  'coronavirus-protection-swiss-cheese-model': 'coronavirus-swiss-cheese',
  'dudit-calculator': 'dudit',
  'denver-hiv-risk-score-calculator': 'denver-hiv-risk-score',
  'etg-calculator': 'etg',
  'event-risk-calculator-coronavirus': 'event-risk-coronavirus',
  'exclusive-pumping-calculator': 'exclusive-pumping',
  'fagerstrom-test-for-nicotine-dependence-calculator': 'fagerstrom',
  'finnegan-score-calculator': 'finnegan',
  'gcs-calculator-glasgow-coma-scale': 'gcs',
  'gir-calculator-glucose-infusion-rate': 'gir',
  'hsi-calculator-heaviness-of-smoking-index': 'hsi',
  'hand-sanitizer-calculator-coronavirus': 'hand-sanitizer-coronavirus',
  'ich-score-calculator': 'ich-score',
  'incidence-rate-calculator': 'incidence-rate',
  'infectious-disease-and-epidemic-calculator-sir-model': 'sir-model',
  'injury-severity-score-calculator': 'injury-severity-score',
  'lrinec-score-calculator': 'lrinec',
  'lung-nodule-growth-rate-calculator': 'lung-nodule-growth-rate',
  'mews-score-calculator': 'mews-score',
  'maintenance-fluids-calculator': 'maintenance-fluids',
  'mask-vs-no-mask-calculator': 'mask-vs-no-mask',
  'max-vaccine-immunity-calculator': 'max-vaccine-immunity',
  'mortality-rate-calculator': 'mortality-rate',
  'nedocs-calculator': 'nedocs',
  'nih-stroke-scale-calculator': 'nih-stroke-scale',
  'nnt-calculator': 'nnt',
  'newborn-hyperbilirubinemia-assessment-calculator': 'newborn-hyperbilirubinemia',
  'pecarn-calculator': 'pecarn',
  'pack-year-calculator': 'pack-year',
  'pediatric-blood-pressure-calculator': 'pediatric-blood-pressure',
  'pediatric-blood-transfusion-volume-calculator': 'pediatric-blood-transfusion-volume',
  'pediatric-blood-volume-calculator': 'pediatric-blood-volume',
  'pediatric-gfr-calculator-glomerular-filtration-rate': 'pediatric-gfr',
  'reopening-calculator-coronavirus': 'reopening-coronavirus',
  'revised-trauma-score-calculator': 'revised-trauma-score',
  'saps-ii-calculator-simplified-acute-physiology-ii-score-calculator': 'saps-ii',
  'scorad-calculator-scoring-atopic-dermatitis': 'scorad',
  'sofa-score-calculator': 'sofa-score',
  'sepsis-calculator-sepsis-3-criteria': 'sepsis-3',
  'shock-index-calculator': 'shock-index',
  'smoking-recovery-calculator': 'smoking-recovery',
  'sobriety-calculator': 'sobriety',
  'social-distancing-calculator-coronavirus': 'social-distancing-coronavirus',
  'standard-drink-calculator': 'standard-drink',
  'tidal-volume-calculator': 'tidal-volume',
  'vaccine-efficacy-calculator': 'vaccine-efficacy',
  'vaccine-queue-calculator-for-australia': 'vaccine-queue-australia',
  'vaccine-queue-calculator-for-canada': 'vaccine-queue-canada',
  'vaccine-queue-calculator-for-england': 'vaccine-queue-england',
  'vaccine-queue-calculator-for-ireland': 'vaccine-queue-ireland',
  'vaccine-queue-calculator-for-malaysia': 'vaccine-queue-malaysia',
  'vaccine-queue-calculator-for-northern-ireland': 'vaccine-queue-northern-ireland',
  'vaccine-queue-calculator-for-scotland': 'vaccine-queue-scotland',
  'vaccine-queue-calculator-for-south-africa': 'vaccine-queue-south-africa',
  'vaccine-queue-calculator-for-wales': 'vaccine-queue-wales',
  'vaccine-queue-calculator-for-the-netherlands': 'vaccine-queue-netherlands',
  'vaccine-queue-calculator-for-the-philippines': 'vaccine-queue-philippines',
  'vaccine-queue-calculator-for-the-uk': 'vaccine-queue-uk',
  'qsofa-score-calculator': 'qsofa-score',
};

const lines = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/).slice(1);
const results = [];

for (const line of lines) {
  const cols = line.match(/("([^"]|"")*"|[^,]+)/g) || [];
  const slug = (cols[1] || '').replace(/^"|"$/g, '');
  const dir = DIR_BY_SLUG[slug];
  if (!dir) {
    results.push({ slug, status: 'DIR_MAP_MISSING' });
    continue;
  }
  const testPath = path.join(CALC, dir, 'calculation.test.ts');
  const sharedArchive = path.join(CALC, 'vaccine-queue-archive', 'calculation.test.ts');
  const archivalDirs = new Set([
    'bidens-vaccine-plan',
    'reopening-coronavirus',
    'social-distancing-coronavirus',
  ]);
  const isQueue = dir.startsWith('vaccine-queue-');

  let runPath = null;
  if (fs.existsSync(testPath)) runPath = testPath;
  else if (isQueue && fs.existsSync(sharedArchive)) runPath = sharedArchive;
  else if (archivalDirs.has(dir)) {
    results.push({ slug, dir, status: 'ARCHIVAL_NO_NUMERIC_TEST' });
    continue;
  } else {
    results.push({ slug, dir, status: 'NO_TEST_FILE' });
    continue;
  }

  const r = spawnSync('npx', ['--yes', 'tsx', runPath], {
    cwd: path.dirname(runPath),
    encoding: 'utf8',
    shell: true,
    timeout: 60000,
  });
  const ok = r.status === 0;
  results.push({
    slug,
    dir,
    status: ok ? 'PASS' : 'FAIL',
    code: r.status,
    err: ok ? '' : (r.stderr || r.stdout || '').slice(0, 400),
  });
  process.stdout.write(`${ok ? 'PASS' : 'FAIL'} ${slug}\n`);
}

const out = path.join(process.env.TEMP || '/tmp', 'omega-70-formula-tests.json');
fs.writeFileSync(out, JSON.stringify(results, null, 2));
const pass = results.filter((r) => r.status === 'PASS').length;
const fail = results.filter((r) => r.status === 'FAIL').length;
const skip = results.filter((r) => !['PASS', 'FAIL'].includes(r.status)).length;
console.log(JSON.stringify({ total: results.length, pass, fail, skip, out }, null, 2));
process.exit(fail ? 1 : 0);
