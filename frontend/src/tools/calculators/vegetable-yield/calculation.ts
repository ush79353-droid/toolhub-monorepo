import { findCrop } from './crops';
import {
  CM_TO_IN,
  FT_TO_M,
  M_TO_FT,
  type VegetableYieldInput,
  type VegetableYieldResult,
} from './types';

/**
 * Omni Vegetable yield (imperial internals):
 * expected_yield(kg) = length_of_row(ft) × rows × yield_rate(kg/ft)
 * garden_length(ft) = length_ft + 3 + 2×seed_in/12
 * garden_width(ft) = ((rows+1)×seed_in/12) + (rows−1)×1.5
 * garden_area(ft²) = garden_length × garden_width
 * https://www.omnicalculator.com/biology/vegetable-yield
 */

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or a positive number.`);
  }
  return n;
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

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateVegetableYield(
  input: VegetableYieldInput,
): VegetableYieldResult {
  const crop = findCrop(input.cropId);
  if (!crop) throw new Error('Choose a crop.');

  const lengthM = parseNonNeg(input.lengthOfRowsM, 'length of rows');
  const rows = parsePositive(input.numberOfRows, 'number of rows');
  if (!(Number.isInteger(rows) || Math.abs(rows - Math.round(rows)) < 1e-9)) {
    throw new Error('Number of rows must be a whole number.');
  }
  const rowCount = Math.round(rows);
  const seedCm = parsePositive(input.seedDistanceCm, 'seed distance');

  const lengthFt = lengthM * M_TO_FT;
  const seedIn = seedCm * CM_TO_IN;
  const yieldRate = crop.yieldRateKgPerFt;

  const expectedYieldKg = lengthFt * rowCount * yieldRate;
  const gardenLengthFt = lengthFt + 3 + (2 * seedIn) / 12;
  const gardenWidthFt =
    ((rowCount + 1) * seedIn) / 12 + (rowCount - 1) * 1.5;
  const gardenAreaFt2 = gardenLengthFt * gardenWidthFt;

  const requiredLengthM = gardenLengthFt * FT_TO_M;
  const requiredWidthM = gardenWidthFt * FT_TO_M;
  const requiredAreaM2 = gardenAreaFt2 * FT_TO_M * FT_TO_M;

  return {
    expectedYieldKg: round(expectedYieldKg, 4),
    requiredLengthM: round(requiredLengthM, 4),
    requiredWidthM: round(requiredWidthM, 4),
    requiredAreaM2: round(requiredAreaM2, 4),
    yieldRateKgPerFt: yieldRate,
    interpretation: `≈ ${round(expectedYieldKg, 2)} kg expected; bed ≈ ${round(requiredLengthM, 2)} m × ${round(requiredWidthM, 2)} m (${round(requiredAreaM2, 2)} m²).`,
    sourceNote:
      'Omni Vegetable yield: kg = row_ft × rows × crop kg/ft; bed ft from Omni path + station spacing.',
    disclaimer:
      'Planning estimate — variety, climate, and losses are not modeled.',
  };
}
