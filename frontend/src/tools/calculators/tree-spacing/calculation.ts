import { M2_PER_ACRE } from './species';
import type { TreeSpacingInput, TreeSpacingResult } from './types';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePositive(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }
  return n;
}

/**
 * Omni Tree spacing: population = floor(L/s) × floor(W/s)
 * Area = L × W (m²); acres = m² / 4046.8564224
 * Species presets are Omni feet values converted to meters.
 */
export function calculateTreeSpacing(
  input: TreeSpacingInput,
): TreeSpacingResult {
  const lengthM = parsePositive(input.lengthM, 'length');
  const widthM = parsePositive(input.widthM, 'width');
  const spacingM = parsePositive(input.spacingM, 'space between trees');

  const areaM2 = lengthM * widthM;
  const areaAcres = areaM2 / M2_PER_ACRE;
  const treePopulation =
    Math.floor(lengthM / spacingM) * Math.floor(widthM / spacingM);

  return {
    areaM2: round(areaM2, 4),
    areaAcres: round(areaAcres, 6),
    spacingM: round(spacingM, 4),
    treePopulation,
    interpretation: `About ${treePopulation} trees on a square grid at ${round(spacingM, 2)} m spacing (${round(areaAcres, 4)} acres).`,
    sourceNote:
      'Omni Tree spacing: population = floor(L/s)×floor(W/s); species spacing from Omni ft presets → m.',
    disclaimer:
      'Planning estimate only — not a forestry planting prescription for your site.',
  };
}
