/**
 * Omni Plant Population Calculator.
 * field_area_m² = length_m × width_m
 * population = area_m² × plants_per_stand / ((plant_spacing_m + walkway_m) × row_spacing_m)
 * per acre = population / (area_m² / 4046.8564224)
 * https://www.omnicalculator.com/biology/plant-population
 */

import type { PlantPopulationResult } from './types';

export const M2_PER_ACRE = 4046.8564224;

export const SOURCE_NOTE =
  'Omni: population = area × plants/stand ÷ ((in-row + walkway) × row spacing); spacings converted cm→m.';

export const DISCLAIMER =
  'Educational planting estimate only — verify stand establishment and local agronomy practice.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePlantPopulation(input: {
  fieldLengthM: number;
  fieldWidthM: number;
  plantSpacingCm: number;
  rowSpacingCm: number;
  walkwayCm: number;
  plantsPerStand: number;
}): PlantPopulationResult {
  const {
    fieldLengthM,
    fieldWidthM,
    plantSpacingCm,
    rowSpacingCm,
    walkwayCm,
    plantsPerStand,
  } = input;

  if (!(fieldLengthM > 0) || !(fieldWidthM > 0)) {
    throw new Error('Field length and width must be positive metres.');
  }
  if (!(plantSpacingCm > 0) || !(rowSpacingCm > 0)) {
    throw new Error('Plant and row spacing must be positive centimetres.');
  }
  if (walkwayCm < 0) {
    throw new Error('Walkway width cannot be negative.');
  }
  if (!(plantsPerStand > 0)) {
    throw new Error('Plants per stand must be positive.');
  }

  const fieldAreaM2 = fieldLengthM * fieldWidthM;
  const plantSpacingM = plantSpacingCm / 100;
  const rowSpacingM = rowSpacingCm / 100;
  const walkwayM = walkwayCm / 100;
  const denom = (plantSpacingM + walkwayM) * rowSpacingM;
  if (!(denom > 0)) {
    throw new Error('Spacing denominator must be positive.');
  }

  const plantPopulation = (fieldAreaM2 * plantsPerStand) / denom;
  const plantPopulationPerAcre =
    plantPopulation / (fieldAreaM2 / M2_PER_ACRE);

  return {
    fieldAreaM2: round(fieldAreaM2, 4),
    fieldAreaHa: round(fieldAreaM2 / 10_000, 6),
    plantPopulation: round(plantPopulation, 2),
    plantPopulationPerAcre: round(plantPopulationPerAcre, 2),
    interpretation: `≈ ${round(plantPopulation, 0)} plants (${round(plantPopulationPerAcre, 0)} /ac).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
