import type {
  GardenGrid,
  HedgerowQuestion,
  PlantSpacingInput,
  PlantSpacingResult,
} from './types';

const TRI_ROW_FACTOR = 0.866; // ≈ √3/2 used by Omni plant spacing

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function cmToM(cm: number): number {
  return cm / 100;
}

function countAlong(dimM: number, borderM: number, spacingM: number): number {
  return Math.floor((dimM - borderM * 2) / spacingM + 1);
}

function squareDensity(spacingM: number): number {
  return 1 / (spacingM * spacingM);
}

function triangularDensity(spacingM: number): number {
  return 2 / (Math.sqrt(3) * spacingM * spacingM);
}

function spacingFromSquareDensity(density: number): number {
  return Math.sqrt(1 / density);
}

function spacingFromTriangularDensity(density: number): number {
  return Math.sqrt(2 / (Math.sqrt(3) * density));
}

export function densityForGrid(grid: GardenGrid, spacingM: number): number {
  if (grid === 'triangular') return triangularDensity(spacingM);
  return squareDensity(spacingM);
}

export function spacingFromDensity(
  grid: GardenGrid,
  density: number,
): number {
  if (grid === 'triangular') return spacingFromTriangularDensity(density);
  return spacingFromSquareDensity(density);
}

function gardenPlants(
  grid: GardenGrid,
  lengthM: number,
  widthM: number,
  borderM: number,
  spacingM: number,
  rowSpacingM: number,
): {
  rows: number;
  plantsPerRow: number;
  evenRowPlants: number | null;
  totalPlants: number;
  triangleRowSpacingM: number | null;
  densityPerM2: number;
} {
  if (grid === 'square') {
    const rows = countAlong(widthM, borderM, spacingM);
    const plantsPerRow = countAlong(lengthM, borderM, spacingM);
    return {
      rows,
      plantsPerRow,
      evenRowPlants: null,
      totalPlants: rows * plantsPerRow,
      triangleRowSpacingM: null,
      densityPerM2: squareDensity(spacingM),
    };
  }

  if (grid === 'rectangular') {
    const rows = countAlong(widthM, borderM, rowSpacingM);
    const plantsPerRow = countAlong(lengthM, borderM, spacingM);
    return {
      rows,
      plantsPerRow,
      evenRowPlants: null,
      totalPlants: rows * plantsPerRow,
      triangleRowSpacingM: null,
      densityPerM2: 1 / (spacingM * rowSpacingM),
    };
  }

  const triangleRowSpacingM = spacingM * TRI_ROW_FACTOR;
  const rows = countAlong(widthM, borderM, triangleRowSpacingM);
  const oddRowPlants = countAlong(lengthM, borderM, spacingM);
  const evenRowPlants = Math.floor(
    (lengthM - borderM * 2 - 0.5 * spacingM) / spacingM + 1,
  );
  const totalPlants =
    Math.floor(rows / 2) * evenRowPlants + Math.ceil(rows / 2) * oddRowPlants;

  return {
    rows,
    plantsPerRow: oddRowPlants,
    evenRowPlants,
    totalPlants,
    triangleRowSpacingM,
    densityPerM2: triangularDensity(spacingM),
  };
}

function hedgePlants(
  question: HedgerowQuestion,
  rows: number,
  lengthM: number,
  spacingM: number | null,
  plantsPerRow: number | null,
): { totalPlants: number; spacingM: number | null; plantsPerRow: number } {
  if (question === 'howMany') {
    if (spacingM === null || spacingM <= 0) {
      throw new Error('Hedge plant spacing must be positive.');
    }
    // Omni customJs: round(hedgerows * (hedge_length / hedgespacing_plant))
    const total = Math.round(rows * (lengthM / spacingM));
    return {
      totalPlants: total,
      spacingM,
      plantsPerRow: Math.round(lengthM / spacingM),
    };
  }

  if (plantsPerRow === null || plantsPerRow <= 0) {
    throw new Error('Plants per row must be positive.');
  }
  const spacing = lengthM / plantsPerRow;
  return {
    totalPlants: plantsPerRow * rows,
    spacingM: spacing,
    plantsPerRow,
  };
}

export function calculatePlantSpacing(
  input: PlantSpacingInput,
): PlantSpacingResult {
  const sourceNote =
    'Formulas match Omni Calculator Plant Spacing (biology/plants): square/rectangular floor counts, triangular √3/2 row pitch, hedgerow round(rows × length / spacing).';
  const disclaimer =
    'Planning estimate only. Check seed packets or nursery spacing for your species.';

  if (input.plantingType === 'hedgerow') {
    const lengthM = parseNum(input.hedgeLengthM);
    const rows = Number(input.hedgeRows);
    if (lengthM === null || lengthM <= 0) {
      throw new Error('Hedge length must be a positive number.');
    }
    if (![1, 2, 3, 4, 5].includes(rows)) {
      throw new Error('Choose 1–5 hedgerow rows.');
    }

    const spacingCm = parseNum(input.hedgeSpacingCm);
    const perRow = parseNum(input.hedgePlantsPerRow);
    const hedge = hedgePlants(
      input.hedgeQuestion,
      rows,
      lengthM,
      spacingCm === null ? null : cmToM(spacingCm),
      perRow,
    );

    const costPer = parseNum(input.costPerPlant);
    const plantingCost =
      costPer !== null && costPer >= 0
        ? Math.round(costPer * hedge.totalPlants * 100) / 100
        : null;

    return {
      areaM2: 0,
      densityPerM2: null,
      rows,
      plantsPerRow: hedge.plantsPerRow,
      evenRowPlants: null,
      totalPlants: hedge.totalPlants,
      triangleRowSpacingM:
        hedge.spacingM !== null
          ? Math.round(hedge.spacingM * 10000) / 10000
          : null,
      plantingCost,
      interpretation:
        input.hedgeQuestion === 'howMany'
          ? `${hedge.totalPlants} plants for a ${rows}-row hedge (${lengthM} m at ${(hedge.spacingM! * 100).toFixed(1)} cm spacing).`
          : `${hedge.totalPlants} plants; in-row spacing ${(hedge.spacingM! * 100).toFixed(1)} cm across ${rows} row(s).`,
      sourceNote,
      disclaimer,
    };
  }

  const lengthM = parseNum(input.lengthM);
  const widthM = parseNum(input.widthM);
  const borderCm = parseNum(input.borderCm);
  const spacingCm = parseNum(input.plantSpacingCm);
  const rowSpacingCm = parseNum(input.rowSpacingCm);

  if (lengthM === null || lengthM <= 0) {
    throw new Error('Area length must be a positive number.');
  }
  if (widthM === null || widthM <= 0) {
    throw new Error('Area width must be a positive number.');
  }
  if (borderCm === null || borderCm < 0) {
    throw new Error('Border must be zero or positive.');
  }
  if (spacingCm === null || spacingCm <= 0) {
    throw new Error('Plant spacing must be a positive number.');
  }

  const borderM = cmToM(borderCm);
  const spacingM = cmToM(spacingCm);
  let rowSpacingM = spacingM;
  if (input.gardenGrid === 'rectangular') {
    if (rowSpacingCm === null || rowSpacingCm <= 0) {
      throw new Error('Row spacing must be a positive number.');
    }
    rowSpacingM = cmToM(rowSpacingCm);
  }

  if (lengthM - 2 * borderM < 0 || widthM - 2 * borderM < 0) {
    throw new Error('Border is too wide for the planting area.');
  }

  const g = gardenPlants(
    input.gardenGrid,
    lengthM,
    widthM,
    borderM,
    spacingM,
    rowSpacingM,
  );

  if (g.rows < 1 || g.plantsPerRow < 1 || g.totalPlants < 1) {
    throw new Error(
      'Spacing is too large for this area after borders — no plants fit.',
    );
  }

  const areaM2 = Math.round(lengthM * widthM * 1e6) / 1e6;
  const costPer = parseNum(input.costPerPlant);
  const plantingCost =
    costPer !== null && costPer >= 0
      ? Math.round(costPer * g.totalPlants * 100) / 100
      : null;

  const rowNote =
    g.triangleRowSpacingM !== null
      ? ` Row pitch ${(g.triangleRowSpacingM * 100).toFixed(1)} cm.`
      : '';

  return {
    areaM2,
    densityPerM2: Math.round(g.densityPerM2 * 10000) / 10000,
    rows: g.rows,
    plantsPerRow: g.plantsPerRow,
    evenRowPlants: g.evenRowPlants,
    totalPlants: g.totalPlants,
    triangleRowSpacingM:
      g.triangleRowSpacingM !== null
        ? Math.round(g.triangleRowSpacingM * 10000) / 10000
        : null,
    plantingCost,
    interpretation: `${g.totalPlants} plants (${g.rows} × ${g.plantsPerRow}${g.evenRowPlants !== null ? ` odd / ${g.evenRowPlants} even` : ''} on ${areaM2} m²).${rowNote}`,
    sourceNote,
    disclaimer,
  };
}
