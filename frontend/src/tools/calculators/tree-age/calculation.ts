import { findSpecies } from './species';
import type { TreeAgeInput, TreeAgeResult } from './types';

export const CM_PER_INCH = 2.54;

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

/**
 * Omni Tree age: age = DBH_inches × species growth factor.
 * DBH_cm = circumference_cm / π; DBH_inches = DBH_cm / 2.54.
 * https://www.omnicalculator.com/biology/tree-age
 */
export function calculateTreeAge(input: TreeAgeInput): TreeAgeResult {
  const species = findSpecies(input.speciesId);
  if (!species) throw new Error('Select a tree species.');

  let circumferenceCm: number;
  let diameterCm: number;

  if (input.known === 'circumference') {
    circumferenceCm = parsePositive(
      input.circumferenceCm,
      'circumference at breast height',
    );
    diameterCm = circumferenceCm / Math.PI;
  } else {
    diameterCm = parsePositive(input.diameterCm, 'diameter at breast height');
    circumferenceCm = diameterCm * Math.PI;
  }

  const diameterInches = diameterCm / CM_PER_INCH;
  const ageYears = round(diameterInches * species.growthFactor, 0);

  return {
    speciesName: species.name,
    growthFactor: species.growthFactor,
    circumferenceCm: round(circumferenceCm, 4),
    diameterCm: round(diameterCm, 4),
    diameterInches: round(diameterInches, 4),
    ageYears,
    interpretation: `Estimated age ≈ ${ageYears} years (${species.name}, growth factor ${species.growthFactor}; DBH ${round(diameterInches, 2)} in).`,
    sourceNote:
      'Omni Tree age: age = DBH(inches) × species growth factor; DBH = circumference/π; breast height ≈ 1.4 m.',
    disclaimer:
      'Rough field estimate only — growth varies by site; ring counts or borings are more accurate.',
  };
}
