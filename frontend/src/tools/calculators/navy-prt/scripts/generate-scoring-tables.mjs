import fs from 'fs';

const src = fs.readFileSync(
  process.argv[2],
  'utf8',
);
const lines = src.split(/\r?\n/);

function parseTime(t) {
  t = t.trim().replace(/;/g, ':');
  if (!t || t === '|') return null;
  const p = t.split(':');
  if (p.length !== 2) return null;
  const min = parseInt(p[0], 10);
  const sec = parseInt(p[1], 10);
  if (!Number.isFinite(min) || !Number.isFinite(sec)) return null;
  return min * 60 + sec;
}

const sections = { low: null, high: null };
let section = null;

for (const line of lines) {
  if (line.includes('Altitudes Less Than 5000')) section = 'low';
  else if (line.includes('Altitudes Greater Than 5000')) section = 'high';
  if (!section) continue;
  if (!sections[section]) sections[section] = {};
  const ageSex = line.match(
    /\|\s*(Males|Females):\s*Age\s*([0-9][^|]*?years[^|]*)/i,
  );
  if (ageSex) {
    const sex = ageSex[1].toLowerCase().startsWith('female')
      ? 'female'
      : 'male';
    const ageRaw = ageSex[2];
    let band = ageRaw.replace(/\s+/g, ' ').trim();
    const m = band.match(/(\d+)\s*-\s*(\d+)/);
    if (m) band = `${m[1]}-${m[2]}`;
    else {
      const p = band.match(/(\d+)\s*\+/);
      band = p ? `${p[1]}+` : 'unknown';
    }
    if (!sections[section][sex]) sections[section][sex] = {};
    sections[section][sex][band] = { rows: [] };
    sections[section]._current = { sex, band };
    continue;
  }
  if (!sections[section]._current) continue;
  if (!line.trim().startsWith('|')) continue;
  const parts = line
    .split('|')
    .map((s) => s.trim())
    .filter((_, i, a) => i > 0 && i < a.length - 1);
  if (parts.length < 8) continue;
  const cat = parts[0];
  if (
    !cat ||
    cat === '---' ||
    cat === 'Performance Category' ||
    cat === 'Category'
  )
    continue;
  const pts = parseInt(parts[2], 10);
  if (!Number.isFinite(pts)) continue;
  const push = parseInt(parts[3], 10);
  const plank = parseTime(parts[4]);
  const run = parseTime(parts[5]);
  const row = parseTime(parts[6]);
  const s500 = parseTime(parts[7]);
  const s450 = parseTime(parts[8]);
  if ([push, plank, run, row, s500, s450].some((v) => v == null)) continue;
  const { sex, band } = sections[section]._current;
  sections[section][sex][band].rows.push({
    pts,
    push,
    plank,
    run,
    row,
    s500,
    s450,
  });
}

delete sections.low?._current;
delete sections.high?._current;

function buildThresholds(rows, key) {
  const pairs = rows.map((r) => [r.pts, r[key]]);
  pairs.sort((a, b) => b[0] - a[0]);
  return pairs;
}

function toTs(objName, data) {
  const sexes = ['male', 'female'];
  const parts = [];
  for (const sex of sexes) {
    const bands = data[sex];
    const bandLines = [];
    for (const [band, val] of Object.entries(bands).sort()) {
      const rows = val.rows;
      bandLines.push(`    "${band}": {
      pushUps: ${JSON.stringify(buildThresholds(rows, 'push'))},
      plankSec: ${JSON.stringify(buildThresholds(rows, 'plank'))},
      run15MiSec: ${JSON.stringify(buildThresholds(rows, 'run'))},
      row2kmSec: ${JSON.stringify(buildThresholds(rows, 'row'))},
      swim500YdSec: ${JSON.stringify(buildThresholds(rows, 's500'))},
      swim450mSec: ${JSON.stringify(buildThresholds(rows, 's450'))},
    }`);
    }
    parts.push(`  ${sex}: {\n${bandLines.join(',\n')}\n  }`);
  }
  return `export const ${objName} = {\n${parts.join(',\n')}\n} as const satisfies AltitudeTables;`;
}

const ages = new Set();
for (const el of ['low', 'high']) {
  for (const sex of ['male', 'female']) {
    Object.keys(sections[el][sex] || {}).forEach((a) => ages.add(a));
  }
}
const AGE_BANDS = [...ages].sort((a, b) => parseInt(a) - parseInt(b));

let out = `/**
 * Navy PRT scoring tables transcribed from Guide 5 Physical Readiness Test (PRT), JUN 2021.
 * Official source: navyreserve.navy.mil Guide 05-Physical Readiness Test (JUN 2021).pdf
 * Tables 4–5: altitudes <5,000 ft and ≥5,000 ft. Educational lookup — verify against current Guide-5A for official tests.
 *
 * Threshold tuples: [points, raw]. Push-ups and forearm plank use minimum raw (reps / seconds).
 * Cardio events use maximum seconds for that point tier (lower time is better).
 */

export const PRT_SOURCE = 'Guide 5 Physical Readiness Test (PRT), JUN 2021';
export const PRT_ALTITUDE_NOTE =
  'Commands at ≥5,000 ft use the elevated altitude tables after acclimation (Guide 5 §2.3).';

export const AGE_BANDS = ${JSON.stringify(AGE_BANDS)} as const;
export type AgeBand = (typeof AGE_BANDS)[number];
export type Sex = 'male' | 'female';
export type Elevation = 'below5000' | 'atOrAbove5000';
export type CardioEvent = 'run15Mi' | 'swim500Yd' | 'swim450m' | 'row2km';
export type Threshold = readonly [points: number, raw: number];

export const EVENT_MIN_POINTS = 45;
export const TOTAL_MAX_POINTS = 300;

export type BandEventTables = {
  readonly pushUps: readonly Threshold[];
  readonly plankSec: readonly Threshold[];
  readonly run15MiSec: readonly Threshold[];
  readonly row2kmSec: readonly Threshold[];
  readonly swim500YdSec: readonly Threshold[];
  readonly swim450mSec: readonly Threshold[];
};

export type AltitudeTables = Record<Sex, Record<AgeBand, BandEventTables>>;

export const COMPOSITE_CATEGORIES = [
  { category: 'Outstanding', level: 'High', minTotal: 300 },
  { category: 'Outstanding', level: 'Medium', minTotal: 285 },
  { category: 'Outstanding', level: 'Low', minTotal: 270 },
  { category: 'Excellent', level: 'High', minTotal: 255 },
  { category: 'Excellent', level: 'Medium', minTotal: 240 },
  { category: 'Excellent', level: 'Low', minTotal: 225 },
  { category: 'Good', level: 'High', minTotal: 210 },
  { category: 'Good', level: 'Medium', minTotal: 195 },
  { category: 'Good', level: 'Low', minTotal: 180 },
  { category: 'Satisfactory', level: 'High', minTotal: 165 },
  { category: 'Satisfactory', level: 'Medium', minTotal: 150 },
  { category: 'Probationary', level: '', minTotal: 135 },
] as const;

`;

out += `${toTs('TABLES_BELOW_5000', sections.low)}\n\n`;
out += `${toTs('TABLES_AT_OR_ABOVE_5000', sections.high)}\n\n`;
out += `export function tablesFor(elevation: Elevation): AltitudeTables {
  return elevation === 'atOrAbove5000' ? TABLES_AT_OR_ABOVE_5000 : TABLES_BELOW_5000;
}

/** Map integer age (years) to Navy PRT band; accepts 17–99+. */
export function ageToBand(ageYears: number): AgeBand | null {
  if (!Number.isFinite(ageYears) || ageYears < 17 || ageYears > 99) return null;
  const age = Math.floor(ageYears);
  if (age <= 19) return '17-19';
  if (age <= 24) return '20-24';
  if (age <= 29) return '25-29';
  if (age <= 34) return '30-34';
  if (age <= 39) return '35-39';
  if (age <= 44) return '40-44';
  if (age <= 49) return '45-49';
  if (age <= 54) return '50-54';
  if (age <= 59) return '55-59';
  if (age <= 64) return '60-64';
  return '65+';
}
`;

const outPath =
  process.argv[3] ??
  new URL('../scoring-tables.ts', import.meta.url).pathname.replace(
    /^\/([A-Z]:)/,
    '$1',
  );
fs.writeFileSync(outPath, out);

let lowBands = 0;
let highBands = 0;
for (const sex of ['male', 'female']) {
  lowBands += Object.keys(sections.low[sex] || {}).length;
  highBands += Object.keys(sections.high[sex] || {}).length;
}
console.log('Wrote', outPath);
console.log('Bands per sex — low:', lowBands / 2, 'high:', highBands / 2);