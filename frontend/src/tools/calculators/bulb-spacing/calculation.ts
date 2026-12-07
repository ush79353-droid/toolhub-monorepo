/**
 * Garden bulb plant counts for rectangular / triangular grids with borders.
 * Rectangular: Nr = floor((dim − 2B)/spacing) + 1; total = rows × perRow
 * Triangular: row spacing = s·√3/2; alternate rows offset by s/2
 * Source: https://www.omnicalculator.com/biology/bulb-spacing
 * (grid counting matches Omni plants / Toodum bulb-spacing documentation)
 */

import type { BulbPlantId, BulbSpacingResult, PlantGrid } from './types';

export const SOURCE_NOTE =
  'Omni-style grid: plants = (floor((L−2B)/s)+1) × rows; triangular rows at s·√3/2 with offset alternate rows.';

export const DISCLAIMER =
  'Estimate for uniform beds. Irregular borders, paths, and obstacles change real counts.';

export interface BulbPlantInfo {
  id: BulbPlantId;
  label: string;
  type: string;
  height: string;
  width: string;
  spacingCm: number;
  plantIn: string;
  flowersIn: string;
  likes: string;
}

export const BULB_PLANTS: readonly BulbPlantInfo[] = [
  {
    id: 'allium',
    label: 'Allium',
    type: 'Perennial',
    height: '30–90 cm (12–36 in)',
    width: '8–10 cm (3–4 in)',
    spacingCm: 10.16,
    plantIn: 'Mid-summer to early autumn',
    flowersIn: 'Spring or early autumn',
    likes: 'Full sun, semi-shade, and moist soil',
  },
  {
    id: 'crocus',
    label: 'Crocus',
    type: 'Perennial',
    height: '8–15 cm',
    width: '5–8 cm',
    spacingCm: 7.62,
    plantIn: 'Autumn',
    flowersIn: 'Late winter to spring',
    likes: 'Full sun to light shade',
  },
  {
    id: 'daffodil',
    label: 'Daffodil',
    type: 'Perennial',
    height: '15–45 cm',
    width: '10–15 cm',
    spacingCm: 12.7,
    plantIn: 'Early autumn (ideally September)',
    flowersIn: 'Spring',
    likes: 'Full sun to partial shade',
  },
  {
    id: 'tulip',
    label: 'Tulip',
    type: 'Perennial (often treated as annual)',
    height: '20–60 cm',
    width: '8–12 cm',
    spacingCm: 10.16,
    plantIn: 'Autumn',
    flowersIn: 'Spring',
    likes: 'Full sun, well-drained soil',
  },
  {
    id: 'hyacinth',
    label: 'Hyacinth',
    type: 'Perennial',
    height: '20–30 cm',
    width: '8–10 cm',
    spacingCm: 10.16,
    plantIn: 'Autumn',
    flowersIn: 'Spring',
    likes: 'Full sun to light shade',
  },
  {
    id: 'muscari',
    label: 'Muscari (grape hyacinth)',
    type: 'Perennial',
    height: '10–20 cm',
    width: '5–8 cm',
    spacingCm: 5.08,
    plantIn: 'Autumn',
    flowersIn: 'Spring',
    likes: 'Full sun to partial shade',
  },
  {
    id: 'iris',
    label: 'Iris',
    type: 'Perennial',
    height: '30–90 cm',
    width: '10–20 cm',
    spacingCm: 15.24,
    plantIn: 'Autumn',
    flowersIn: 'Spring to early summer',
    likes: 'Full sun, well-drained soil',
  },
  {
    id: 'bluebell',
    label: 'Bluebell',
    type: 'Perennial',
    height: '20–40 cm',
    width: '8–12 cm',
    spacingCm: 10.16,
    plantIn: 'Autumn',
    flowersIn: 'Spring',
    likes: 'Partial shade, moist soil',
  },
  {
    id: 'anemone',
    label: 'Anemone',
    type: 'Perennial',
    height: '15–30 cm',
    width: '8–12 cm',
    spacingCm: 10.16,
    plantIn: 'Autumn or spring',
    flowersIn: 'Spring',
    likes: 'Sun to semi-shade',
  },
  {
    id: 'cyclamen',
    label: 'Cyclamen',
    type: 'Perennial',
    height: '10–20 cm',
    width: '10–15 cm',
    spacingCm: 10.16,
    plantIn: 'Autumn or spring',
    flowersIn: 'Autumn to spring',
    likes: 'Shade to semi-shade',
  },
  {
    id: 'fritillaria',
    label: 'Fritillaria',
    type: 'Perennial',
    height: '20–100 cm',
    width: '10–20 cm',
    spacingCm: 15.24,
    plantIn: 'Autumn',
    flowersIn: 'Spring',
    likes: 'Sun to light shade',
  },
  {
    id: 'snowdrop',
    label: 'Snowdrop',
    type: 'Perennial',
    height: '10–20 cm',
    width: '5–8 cm',
    spacingCm: 7.62,
    plantIn: 'Spring (in the green) or autumn',
    flowersIn: 'Late winter to early spring',
    likes: 'Partial shade, moist soil',
  },
  {
    id: 'custom',
    label: 'Custom spacing',
    type: '—',
    height: '—',
    width: '—',
    spacingCm: 10.16,
    plantIn: '—',
    flowersIn: '—',
    likes: 'Enter your own plant spacing',
  },
];

export function getPlantInfo(id: BulbPlantId): BulbPlantInfo {
  return BULB_PLANTS.find((p) => p.id === id) ?? BULB_PLANTS[0]!;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function countAlong(usable: number, spacing: number): number {
  if (!(usable >= 0) || !(spacing > 0)) return 0;
  return Math.floor(usable / spacing) + 1;
}

export function calculateBulbSpacing(input: {
  grid: PlantGrid;
  lengthM: number;
  widthM: number;
  borderM: number;
  plantSpacingCm: number;
  rowSpacingCm?: number | null;
}): BulbSpacingResult {
  const { lengthM, widthM, borderM, plantSpacingCm, grid } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Length and width must be positive (m).');
  }
  if (!(borderM >= 0)) {
    throw new Error('Border must be ≥ 0.');
  }
  if (!(plantSpacingCm > 0)) {
    throw new Error('Plant spacing must be positive (cm).');
  }

  const usableLengthM = lengthM - 2 * borderM;
  const usableWidthM = widthM - 2 * borderM;
  if (usableLengthM < 0 || usableWidthM < 0) {
    throw new Error('Border is too large for the bed dimensions.');
  }

  const plantSpacingM = plantSpacingCm / 100;
  let rowSpacingM: number;
  if (grid === 'triangular') {
    rowSpacingM = plantSpacingM * Math.sqrt(3) / 2;
  } else {
    const rowCm = input.rowSpacingCm;
    if (rowCm == null || !(rowCm > 0)) {
      throw new Error('Row spacing must be positive (cm).');
    }
    rowSpacingM = rowCm / 100;
  }

  const rows = countAlong(usableWidthM, rowSpacingM);
  let plantsPerRow = countAlong(usableLengthM, plantSpacingM);
  let plantCount: number;

  if (grid === 'rectangular') {
    plantCount = rows * plantsPerRow;
  } else {
    const odd = countAlong(usableLengthM, plantSpacingM);
    const evenUsable = usableLengthM - 0.5 * plantSpacingM;
    const even =
      evenUsable < 0 ? 0 : Math.floor(evenUsable / plantSpacingM) + 1;
    const oddRows = Math.ceil(rows / 2);
    const evenRows = Math.floor(rows / 2);
    plantCount = oddRows * odd + evenRows * even;
    plantsPerRow = odd;
  }

  if (plantCount < 1) {
    throw new Error('No plants fit with the given spacing and border.');
  }

  return {
    areaM2: round(lengthM * widthM, 6),
    usableLengthM: round(usableLengthM, 6),
    usableWidthM: round(usableWidthM, 6),
    plantSpacingM: round(plantSpacingM, 6),
    rowSpacingM: round(rowSpacingM, 6),
    plantsPerRow,
    rows,
    plantCount,
    interpretation: `${plantCount} plants on a ${grid} grid (${rows} rows).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
