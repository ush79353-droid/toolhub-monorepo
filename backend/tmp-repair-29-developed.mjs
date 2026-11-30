/**
 * Guarded isDeveloped repair for the 29 audit FAIL tools.
 * Verifies module + registry presence, then sets isDeveloped=true via Mongoose save.
 * Preserves indexable / isActive / componentKey.
 */
import fs from 'node:fs';
import path from 'node:path';
import { connectDB, disconnectDB } from './src/config/database.ts';
import { Tool } from './src/modules/tools/tool.model.ts';
import { isApprovedComponentKey } from './src/modules/tools/tool.key.ts';

const ROOT = 'D:/Project/ToolHub';
const KEYS = fs.readFileSync(
  path.join(ROOT, 'frontend/src/tools/registry/keys.ts'),
  'utf8',
);
const INDEX = fs.readFileSync(
  path.join(ROOT, 'frontend/src/tools/registry/index.ts'),
  'utf8',
);
const DETAILS = fs.readFileSync(
  path.join(ROOT, 'frontend/src/tools/registry/details.ts'),
  'utf8',
);
const TOOL_KEY = fs.readFileSync(
  path.join(ROOT, 'backend/src/modules/tools/tool.key.ts'),
  'utf8',
);
const CALC = path.join(ROOT, 'frontend/src/tools/calculators');

const TARGETS = [
  { id: '6af46f12a27d8d1d4e990340', slug: '2020-vision-calculator-for-2020', key: 'Vision2020Calculator', dir: 'vision-2020' },
  { id: '6af46f12a27d8d1d4e990325', slug: 'adjusted-age-calculator', key: 'AdjustedAgeCalculator', dir: 'adjusted-age' },
  { id: '6af46f12a27d8d1d4e990315', slug: 'alvarado-score-calculator', key: 'AlvaradoScoreCalculator', dir: 'alvarado-score' },
  { id: '6af46f12a27d8d1d4e990316', slug: 'apache-ii-calculator', key: 'ApacheIiCalculator', dir: 'apache-ii' },
  { id: '6af46f12a27d8d1d4e990326', slug: 'apgar-score-calculator', key: 'ApgarScoreCalculator', dir: 'apgar-score' },
  { id: '6af46f12a27d8d1d4e990327', slug: 'baby-eye-color-calculator', key: 'BabyEyeColorCalculator', dir: 'baby-eye-color' },
  { id: '6af46f12a27d8d1d4e990328', slug: 'baby-formula-calculator', key: 'BabyFormulaCalculator', dir: 'baby-formula' },
  { id: '6af46f12a27d8d1d4e990329', slug: 'babys-milk-intake-calculator', key: 'BabysMilkIntakeCalculator', dir: 'babys-milk-intake' },
  { id: '6af46f12a27d8d1d4e990305', slug: 'bidens-vaccine-plan-calculator', key: 'BidensVaccinePlanCalculator', dir: 'bidens-vaccine-plan' },
  { id: '6af46f12a27d8d1d4e990333', slug: 'coronavirus-protection-swiss-cheese-model', key: 'CoronavirusSwissCheeseCalculator', dir: 'coronavirus-swiss-cheese' },
  { id: '6af46f12a27d8d1d4e990334', slug: 'covid-19-mortality-risk-calculator', key: 'Covid19MortalityRiskCalculator', dir: 'covid19-mortality-risk' },
  { id: '6af46f12a27d8d1d4e990306', slug: 'covid-19-vaccine-production-calculator', key: 'Covid19VaccineProductionCalculator', dir: 'covid19-vaccine-production' },
  { id: '6af46f12a27d8d1d4e990335', slug: 'denver-hiv-risk-score-calculator', key: 'DenverHivRiskScoreCalculator', dir: 'denver-hiv-risk-score' },
  { id: '6af46f12a27d8d1d4e9902fc', slug: 'dudit-calculator', key: 'DuditCalculator', dir: 'dudit' },
  { id: '6af46f12a27d8d1d4e9902fd', slug: 'etg-calculator', key: 'EtgCalculator', dir: 'etg' },
  { id: '6af46f12a27d8d1d4e990336', slug: 'event-risk-calculator-coronavirus', key: 'EventRiskCoronavirusCalculator', dir: 'event-risk-coronavirus' },
  { id: '6af46f12a27d8d1d4e99032a', slug: 'exclusive-pumping-calculator', key: 'ExclusivePumpingCalculator', dir: 'exclusive-pumping' },
  { id: '6af46f12a27d8d1d4e9902fe', slug: 'fagerstrom-test-for-nicotine-dependence-calculator', key: 'FagerstromCalculator', dir: 'fagerstrom' },
  { id: '6af46f12a27d8d1d4e9902ff', slug: 'finnegan-score-calculator', key: 'FinneganCalculator', dir: 'finnegan' },
  { id: '6af46f12a27d8d1d4e990317', slug: 'gcs-calculator-glasgow-coma-scale', key: 'GcsCalculator', dir: 'gcs' },
  { id: '6af46f12a27d8d1d4e99032b', slug: 'gir-calculator-glucose-infusion-rate', key: 'GirCalculator', dir: 'gir' },
  { id: '6af46f12a27d8d1d4e990337', slug: 'hand-sanitizer-calculator-coronavirus', key: 'HandSanitizerCoronavirusCalculator', dir: 'hand-sanitizer-coronavirus' },
  { id: '6af46f12a27d8d1d4e990300', slug: 'hsi-calculator-heaviness-of-smoking-index', key: 'HsiCalculator', dir: 'hsi' },
  { id: '6af46f12a27d8d1d4e990318', slug: 'ich-score-calculator', key: 'IchScoreCalculator', dir: 'ich-score' },
  { id: '6af46f12a27d8d1d4e990338', slug: 'incidence-rate-calculator', key: 'IncidenceRateCalculator', dir: 'incidence-rate' },
  { id: '6af46f12a27d8d1d4e990339', slug: 'infectious-disease-and-epidemic-calculator-sir-model', key: 'SirModelCalculator', dir: 'sir-model', exportFile: 'SirCalculator.tsx' },
  { id: '6af46f12a27d8d1d4e990319', slug: 'injury-severity-score-calculator', key: 'IssCalculator', dir: 'injury-severity-score' },
  { id: '6af46f12a27d8d1d4e99031a', slug: 'lrinec-score-calculator', key: 'LrinecCalculator', dir: 'lrinec' },
  { id: '6af46f12a27d8d1d4e99032c', slug: 'maintenance-fluids-calculator', key: 'MaintenanceFluidsCalculator', dir: 'maintenance-fluids' },
];

function moduleOk(t) {
  const base = path.join(CALC, t.dir);
  if (!fs.existsSync(base)) return { ok: false, reason: 'DIR_MISSING' };
  const exportFile = t.exportFile || `${t.key}.tsx`;
  if (!fs.existsSync(path.join(base, exportFile))) return { ok: false, reason: `EXPORT_MISSING:${exportFile}` };
  if (!fs.existsSync(path.join(base, 'detail.tsx'))) return { ok: false, reason: 'DETAIL_MISSING' };
  if (!fs.existsSync(path.join(base, 'calculation.ts'))) return { ok: false, reason: 'ENGINE_MISSING' };
  const reg =
    KEYS.includes(`'${t.key}'`) &&
    INDEX.includes(`${t.key}:`) &&
    DETAILS.includes(`${t.key}:`) &&
    TOOL_KEY.includes(`'${t.key}'`) &&
    isApprovedComponentKey(t.key);
  if (!reg) return { ok: false, reason: 'REGISTRY_GAP' };
  return { ok: true, reason: 'OK' };
}

await connectDB();
const ledger = [];

for (const t of TARGETS) {
  const pre = await Tool.findById(t.id).lean();
  const check = moduleOk(t);
  const row = {
    calculator: pre?.name || t.slug,
    slug: t.slug,
    mongo_id: t.id,
    component_key: t.key,
    before_isDeveloped: pre?.isDeveloped,
    before_isActive: pre?.isActive,
    before_indexable: pre?.indexable,
    after_isDeveloped: null,
    after_isActive: null,
    after_indexable: null,
    identity_verified: false,
    update_status: 'SKIPPED',
    readback_verified: false,
    root_cause_notes: '',
  };

  if (!pre) {
    row.update_status = 'MISSING_ROW';
    ledger.push(row);
    continue;
  }
  if (pre.slug !== t.slug) {
    row.update_status = 'SLUG_MISMATCH';
    row.root_cause_notes = `live slug ${pre.slug}`;
    ledger.push(row);
    continue;
  }
  if (pre.componentKey !== t.key) {
    row.update_status = 'COMPONENT_MISMATCH';
    row.root_cause_notes = `live key ${pre.componentKey}`;
    ledger.push(row);
    continue;
  }
  if (!check.ok) {
    row.update_status = `BLOCKED_${check.reason}`;
    ledger.push(row);
    continue;
  }

  row.identity_verified = true;

  if (pre.isDeveloped === true) {
    row.update_status = 'ALREADY_TRUE';
    row.after_isDeveloped = true;
    row.after_isActive = pre.isActive;
    row.after_indexable = pre.indexable;
    row.readback_verified = true;
    ledger.push(row);
    continue;
  }

  const doc = await Tool.findById(t.id);
  doc.isDeveloped = true;
  // preserve indexable / isActive / componentKey
  await doc.save();
  const post = await Tool.findById(t.id).lean();
  row.after_isDeveloped = post.isDeveloped;
  row.after_isActive = post.isActive;
  row.after_indexable = post.indexable;
  row.update_status =
    post.isDeveloped === true &&
    post.isActive === pre.isActive &&
    post.indexable === pre.indexable &&
    post.componentKey === t.key
      ? 'UPDATED_OK'
      : 'READBACK_MISMATCH';
  row.readback_verified = post.isDeveloped === true;
  row.root_cause_notes =
    'Repaired after verifying module+registry; prior false likely from development-audit bulk sync (saveDevelopmentAudit)';
  ledger.push(row);
}

const out = path.join(process.env.TEMP || '/tmp', 'omega-29-repair-ledger.json');
fs.writeFileSync(out, JSON.stringify(ledger, null, 2));
const ok = ledger.filter((r) => r.update_status === 'UPDATED_OK' || r.update_status === 'ALREADY_TRUE').length;
const bad = ledger.filter((r) => !['UPDATED_OK', 'ALREADY_TRUE'].includes(r.update_status));
console.log(JSON.stringify({ total: ledger.length, ok, bad: bad.length, badRows: bad, out }, null, 2));
await disconnectDB();
process.exit(bad.length ? 1 : 0);
