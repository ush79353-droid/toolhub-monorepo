import fs from 'node:fs';
import path from 'path';
import { connectDB, disconnectDB } from './src/config/database.ts';
import { Tool } from './src/modules/tools/tool.model.ts';
import { isApprovedComponentKey } from './src/modules/tools/tool.key.ts';

const TARGETS = [
  { id: '6af46f12a27d8d1d4e990340', slug: '2020-vision-calculator-for-2020', component: 'Vision2020Calculator', name: '20/20 Vision Calculator for 2020' },
  { id: '6af46f12a27d8d1d4e990325', slug: 'adjusted-age-calculator', component: 'AdjustedAgeCalculator', name: 'Adjusted Age Calculator' },
  { id: '6af46f12a27d8d1d4e990315', slug: 'alvarado-score-calculator', component: 'AlvaradoScoreCalculator', name: 'Alvarado Score Calculator' },
  { id: '6af46f12a27d8d1d4e990316', slug: 'apache-ii-calculator', component: 'ApacheIiCalculator', name: 'APACHE II Calculator' },
  { id: '6af46f12a27d8d1d4e990326', slug: 'apgar-score-calculator', component: 'ApgarScoreCalculator', name: 'APGAR Score Calculator' },
  { id: '6af46f12a27d8d1d4e990327', slug: 'baby-eye-color-calculator', component: 'BabyEyeColorCalculator', name: 'Baby Eye Color Calculator' },
  { id: '6af46f12a27d8d1d4e990328', slug: 'baby-formula-calculator', component: 'BabyFormulaCalculator', name: 'Baby Formula Calculator' },
  { id: '6af46f12a27d8d1d4e990329', slug: 'babys-milk-intake-calculator', component: 'BabysMilkIntakeCalculator', name: "Baby's Milk Intake Calculator" },
  { id: '6af46f12a27d8d1d4e990305', slug: 'bidens-vaccine-plan-calculator', component: 'BidensVaccinePlanCalculator', name: "Biden's Vaccine Plan Calculator" },
  { id: '6af46f12a27d8d1d4e990333', slug: 'coronavirus-protection-swiss-cheese-model', component: 'CoronavirusSwissCheeseCalculator', name: 'Coronavirus Protection - Swiss Cheese Model' },
  { id: '6af46f12a27d8d1d4e990334', slug: 'covid-19-mortality-risk-calculator', component: 'Covid19MortalityRiskCalculator', name: 'COVID-19 Mortality Risk Calculator' },
  { id: '6af46f12a27d8d1d4e990306', slug: 'covid-19-vaccine-production-calculator', component: 'Covid19VaccineProductionCalculator', name: 'COVID-19 Vaccine Production Calculator' },
  { id: '6af46f12a27d8d1d4e990335', slug: 'denver-hiv-risk-score-calculator', component: 'DenverHivRiskScoreCalculator', name: 'Denver HIV Risk Score Calculator' },
  { id: '6af46f12a27d8d1d4e9902fc', slug: 'dudit-calculator', component: 'DuditCalculator', name: 'DUDIT Calculator' },
  { id: '6af46f12a27d8d1d4e9902fd', slug: 'etg-calculator', component: 'EtgCalculator', name: 'EtG Calculator' },
  { id: '6af46f12a27d8d1d4e990336', slug: 'event-risk-calculator-coronavirus', component: 'EventRiskCoronavirusCalculator', name: 'Event Risk Calculator - Coronavirus' },
  { id: '6af46f12a27d8d1d4e99032a', slug: 'exclusive-pumping-calculator', component: 'ExclusivePumpingCalculator', name: 'Exclusive Pumping Calculator' },
  { id: '6af46f12a27d8d1d4e9902fe', slug: 'fagerstrom-test-for-nicotine-dependence-calculator', component: 'FagerstromCalculator', name: 'Fagerstrom Test for Nicotine Dependence Calculator' },
  { id: '6af46f12a27d8d1d4e9902ff', slug: 'finnegan-score-calculator', component: 'FinneganCalculator', name: 'Finnegan Score Calculator' },
  { id: '6af46f12a27d8d1d4e990317', slug: 'gcs-calculator-glasgow-coma-scale', component: 'GcsCalculator', name: 'GCS Calculator (Glasgow Coma Scale)' },
  { id: '6af46f12a27d8d1d4e99032b', slug: 'gir-calculator-glucose-infusion-rate', component: 'GirCalculator', name: 'GIR calculator (Glucose Infusion Rate)' },
  { id: '6af46f12a27d8d1d4e990337', slug: 'hand-sanitizer-calculator-coronavirus', component: 'HandSanitizerCoronavirusCalculator', name: 'Hand Sanitizer Calculator - Coronavirus' },
  { id: '6af46f12a27d8d1d4e990300', slug: 'hsi-calculator-heaviness-of-smoking-index', component: 'HsiCalculator', name: 'HSI Calculator — Heaviness of Smoking Index' },
  { id: '6af46f12a27d8d1d4e990318', slug: 'ich-score-calculator', component: 'IchScoreCalculator', name: 'ICH Score Calculator' },
  { id: '6af46f12a27d8d1d4e990338', slug: 'incidence-rate-calculator', component: 'IncidenceRateCalculator', name: 'Incidence Rate Calculator' },
  { id: '6af46f12a27d8d1d4e990339', slug: 'infectious-disease-and-epidemic-calculator-sir-model', component: 'SirModelCalculator', name: 'Infectious Disease and Epidemic Calculator (SIR Model)' },
  { id: '6af46f12a27d8d1d4e990319', slug: 'injury-severity-score-calculator', component: 'IssCalculator', name: 'Injury Severity Score Calculator' },
  { id: '6af46f12a27d8d1d4e99031a', slug: 'lrinec-score-calculator', component: 'LrinecCalculator', name: 'LRINEC Score Calculator' },
  { id: '6af46f12a27d8d1d4e99032c', slug: 'maintenance-fluids-calculator', component: 'MaintenanceFluidsCalculator', name: 'Maintenance Fluids Calculator' },
];

const KEYS = fs.readFileSync('../frontend/src/tools/registry/keys.ts', 'utf8');
const INDEX = fs.readFileSync('../frontend/src/tools/registry/index.ts', 'utf8');
const DETAILS = fs.readFileSync('../frontend/src/tools/registry/details.ts', 'utf8');
const TOOL_KEY = fs.readFileSync('./src/modules/tools/tool.key.ts', 'utf8');

function moduleOk(component) {
  // SIR special-case
  if (component === 'SirModelCalculator') {
    return fs.existsSync('../frontend/src/tools/calculators/sir-model/SirCalculator.tsx');
  }
  const calcRoot = '../frontend/src/tools/calculators';
  for (const d of fs.readdirSync(calcRoot)) {
    if (fs.existsSync(path.join(calcRoot, d, `${component}.tsx`))) return true;
  }
  return false;
}

await connectDB();
const rows = [];
for (const t of TARGETS) {
  const doc = await Tool.findById(t.id).lean();
  const identity =
    doc &&
    String(doc._id) === t.id &&
    doc.slug === t.slug &&
    doc.componentKey === t.component;
  const reg =
    KEYS.includes(`'${t.component}'`) &&
    INDEX.includes(`${t.component}:`) &&
    DETAILS.includes(`${t.component}:`) &&
    TOOL_KEY.includes(`'${t.component}'`) &&
    isApprovedComponentKey(t.component);
  rows.push({
    ...t,
    found: Boolean(doc),
    liveKey: doc?.componentKey ?? null,
    liveSlug: doc?.slug ?? null,
    before_isDeveloped: doc?.isDeveloped ?? null,
    before_isActive: doc?.isActive ?? null,
    before_indexable: doc?.indexable ?? null,
    identity_ok: Boolean(identity),
    registry_ok: reg,
    module_ok: moduleOk(t.component),
    eligible:
      Boolean(identity) &&
      reg &&
      moduleOk(t.component) &&
      doc?.componentKey === t.component,
  });
}
console.log(JSON.stringify(rows, null, 2));
console.log(
  'summary',
  JSON.stringify({
    total: rows.length,
    eligible: rows.filter((r) => r.eligible).length,
    stillFalse: rows.filter((r) => r.before_isDeveloped !== true).length,
    alreadyTrue: rows.filter((r) => r.before_isDeveloped === true).length,
    ineligible: rows.filter((r) => !r.eligible).map((r) => r.slug),
  }),
);
await disconnectDB();
process.exit(0);
