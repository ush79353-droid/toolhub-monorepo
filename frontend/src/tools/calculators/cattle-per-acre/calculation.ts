/**
 * Cattle per acre (stocking rate) from pasture forage AUM yield × utilization ÷ AU.
 * Table: Alberta Forage Manual via Omni. 1 AUM = 915 lb (NRCS).
 * Source: https://www.omnicalculator.com/biology/cattle-per-acre
 */

import {
  CATTLE_TYPES,
  FORAGE_AUM_PER_AC,
  KG_PER_AUM_DISPLAY,
  KG_PER_LB,
  LB_PER_AUM,
  type CattleTypeId,
  type PastureConditionId,
  type PrecipitationZoneId,
} from './tables';
import type { CattlePerAcreResult, ForageMode } from './types';

export const SOURCE_NOTE =
  'Omni / Alberta Forage Manual AUM-ac table; NRCS 915 lb per AUM.';

export const DISCLAIMER =
  'Planning estimate only — actual forage varies by species, season, and management. Confirm stocking with a local advisor.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function lookupAumPerAc(
  precip: PrecipitationZoneId,
  condition: PastureConditionId,
): number {
  return FORAGE_AUM_PER_AC[precip][condition];
}

export function resolveAnimalUnits(
  cattleTypeId: CattleTypeId,
  customAnimalUnits: number | null,
): number {
  const row = CATTLE_TYPES.find((c) => c.id === cattleTypeId);
  if (!row) throw new Error('Unknown cattle type.');
  if (row.animalUnits != null) return row.animalUnits;
  if (customAnimalUnits == null || !(customAnimalUnits > 0)) {
    throw new Error('Enter a positive custom animal-unit value.');
  }
  return customAnimalUnits;
}

export function calculateCattlePerAcre(input: {
  cattleTypeId: CattleTypeId;
  customAnimalUnits: number | null;
  pastureAcres: number;
  forageMode: ForageMode;
  precipitationId: PrecipitationZoneId;
  conditionId: PastureConditionId;
  manualAumPerAc: number | null;
  utilizationPercent: number;
}): CattlePerAcreResult {
  const { pastureAcres, utilizationPercent } = input;
  if (!(pastureAcres > 0) || !Number.isFinite(pastureAcres)) {
    throw new Error('Pasture area must be a positive number of acres.');
  }
  if (
    !(utilizationPercent > 0) ||
    utilizationPercent > 100 ||
    !Number.isFinite(utilizationPercent)
  ) {
    throw new Error('Utilization rate must be between 0 and 100%.');
  }

  const animalUnits = resolveAnimalUnits(
    input.cattleTypeId,
    input.customAnimalUnits,
  );

  let aumPerAc: number;
  if (input.forageMode === 'manual') {
    if (input.manualAumPerAc == null || !(input.manualAumPerAc > 0)) {
      throw new Error('Enter a positive forage yield in AUM/ac.');
    }
    aumPerAc = input.manualAumPerAc;
  } else {
    aumPerAc = lookupAumPerAc(input.precipitationId, input.conditionId);
  }

  const kgPerAc = aumPerAc * KG_PER_AUM_DISPLAY;
  const util = utilizationPercent / 100;
  const monthlyKgPerAc = kgPerAc * util;
  const totalKg = monthlyKgPerAc * pastureAcres;
  const kgPerAumDemand = LB_PER_AUM * KG_PER_LB;
  const totalAum = totalKg / kgPerAumDemand;
  const totalCattle = totalAum / animalUnits;
  const cattlePerAc = totalCattle / pastureAcres;

  return {
    estimatedAumPerAc: round(aumPerAc, 4),
    estimatedKgPerAc: round(kgPerAc, 2),
    monthlyForageKgPerAc: round(monthlyKgPerAc, 2),
    totalForageKg: round(totalKg, 2),
    totalForageAum: round(totalAum, 4),
    totalCattle: round(totalCattle, 4),
    cattlePerAc: round(cattlePerAc, 4),
    animalUnits,
    interpretation: `${round(cattlePerAc, 4)} cattle/ac from ${round(aumPerAc, 2)} AUM/ac × ${utilizationPercent}% util ÷ ${animalUnits} AU.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
