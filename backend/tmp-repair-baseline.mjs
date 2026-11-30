import { connectDB } from './src/config/database.ts';
import { Tool } from './src/modules/tools/tool.model.ts';

const TARGETS = [
  ['6af46f12a27d8d1d4e990340', 'Vision2020Calculator'],
  ['6af46f12a27d8d1d4e990325', 'AdjustedAgeCalculator'],
  ['6af46f12a27d8d1d4e990315', 'AlvaradoScoreCalculator'],
  ['6af46f12a27d8d1d4e990316', 'ApacheIiCalculator'],
  ['6af46f12a27d8d1d4e990326', 'ApgarScoreCalculator'],
  ['6af46f12a27d8d1d4e990327', 'BabyEyeColorCalculator'],
  ['6af46f12a27d8d1d4e990328', 'BabyFormulaCalculator'],
  ['6af46f12a27d8d1d4e990329', 'BabysMilkIntakeCalculator'],
  ['6af46f12a27d8d1d4e990305', 'BidensVaccinePlanCalculator'],
  ['6af46f12a27d8d1d4e990333', 'CoronavirusSwissCheeseCalculator'],
  ['6af46f12a27d8d1d4e990334', 'Covid19MortalityRiskCalculator'],
  ['6af46f12a27d8d1d4e990306', 'Covid19VaccineProductionCalculator'],
  ['6af46f12a27d8d1d4e990335', 'DenverHivRiskScoreCalculator'],
  ['6af46f12a27d8d1d4e9902fc', 'DuditCalculator'],
  ['6af46f12a27d8d1d4e9902fd', 'EtgCalculator'],
  ['6af46f12a27d8d1d4e990336', 'EventRiskCoronavirusCalculator'],
  ['6af46f12a27d8d1d4e99032a', 'ExclusivePumpingCalculator'],
  ['6af46f12a27d8d1d4e9902fe', 'FagerstromCalculator'],
  ['6af46f12a27d8d1d4e9902ff', 'FinneganCalculator'],
  ['6af46f12a27d8d1d4e990317', 'GcsCalculator'],
  ['6af46f12a27d8d1d4e99032b', 'GirCalculator'],
  ['6af46f12a27d8d1d4e990337', 'HandSanitizerCoronavirusCalculator'],
  ['6af46f12a27d8d1d4e990300', 'HsiCalculator'],
  ['6af46f12a27d8d1d4e990318', 'IchScoreCalculator'],
  ['6af46f12a27d8d1d4e990338', 'IncidenceRateCalculator'],
  ['6af46f12a27d8d1d4e990339', 'SirModelCalculator'],
  ['6af46f12a27d8d1d4e990319', 'IssCalculator'],
  ['6af46f12a27d8d1d4e99031a', 'LrinecCalculator'],
  ['6af46f12a27d8d1d4e99032c', 'MaintenanceFluidsCalculator'],
];

await connectDB();
const ids = TARGETS.map(([id]) => id);
const rows = await Tool.find({ _id: { $in: ids } })
  .select('name slug componentKey isDeveloped isActive indexable')
  .lean();
const byId = new Map(rows.map((r) => [String(r._id), r]));

let stillBad = 0;
let alreadyFixed = 0;
let missing = 0;
let keyMismatch = 0;
const ledger = [];
for (const [id, expectedKey] of TARGETS) {
  const r = byId.get(id);
  if (!r) {
    missing++;
    ledger.push({ id, status: 'MISSING' });
    continue;
  }
  if (r.componentKey !== expectedKey) keyMismatch++;
  if (r.isDeveloped === true) alreadyFixed++;
  else stillBad++;
  ledger.push({
    id,
    name: r.name,
    slug: r.slug,
    componentKey: r.componentKey,
    expectedKey,
    isDeveloped: r.isDeveloped,
    isActive: r.isActive,
    indexable: r.indexable,
    needsRepair: r.isDeveloped !== true,
  });
}

// batch-wide active while undeveloped
const batchSlugs = [
  ...ledger.filter((x) => x.slug).map((x) => x.slug),
];
const allUndev = await Tool.countDocuments({
  componentKey: { $exists: true, $nin: [null, ''] },
  isActive: true,
  isDeveloped: false,
});

console.log(JSON.stringify({ stillBad, alreadyFixed, missing, keyMismatch, allActiveUndeveloped: allUndev, sample: ledger.slice(0, 3), bad: ledger.filter(x => x.needsRepair).map(x => x.slug) }, null, 2));
process.exit(0);
