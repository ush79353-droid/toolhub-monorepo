import type { VegetableSeedInput, VegetableSeedResult } from './types';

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
 * Omni Vegetable seed:
 * noOfSeeds = floor(lengthOfRow / seedDistance) * noOfRows
 * noOfSeedlings = floor(lengthOfRow / seedlingDistance) * noOfRows
 * https://www.omnicalculator.com/biology/vegetable-seed
 */
export function calculateVegetableSeed(
  input: VegetableSeedInput,
): VegetableSeedResult {
  const rowLen = parsePositive(input.rowLengthCm, 'seed row length');
  const rows = parsePositive(input.rowCount, 'number of seed rows');
  const seedDist = parsePositive(input.seedDistanceCm, 'seed distance');
  if (!(Number.isInteger(rows) || Math.abs(rows - Math.round(rows)) < 1e-9)) {
    throw new Error('Number of seed rows must be a whole number.');
  }

  const seedCount = Math.floor(rowLen / seedDist) * Math.round(rows);

  const sRowLen = parsePositive(
    input.seedlingRowLengthCm,
    'seedling row length',
  );
  const sRows = parsePositive(
    input.seedlingRowCount,
    'number of seedling rows',
  );
  const sDist = parsePositive(input.seedlingDistanceCm, 'seedling distance');
  if (!(Number.isInteger(sRows) || Math.abs(sRows - Math.round(sRows)) < 1e-9)) {
    throw new Error('Number of seedling rows must be a whole number.');
  }

  const seedlingCount = Math.floor(sRowLen / sDist) * Math.round(sRows);

  return {
    seedCount,
    seedlingCount,
    interpretation: `≈ ${seedCount} seeds and ${seedlingCount} seedlings for the entered rows.`,
    sourceNote:
      'Omni Vegetable seed: count = floor(row length / spacing) × rows; crop spacings from Omni inch presets → cm.',
    disclaimer:
      'Planning estimate — adjust for germination rate, thinning, and bed layout.',
  };
}
