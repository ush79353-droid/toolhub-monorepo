/**
 * Fuel consumption engine — normalize to km + liters; L/100 km & km/L derived.
 * Reuses MPG calculator constants for US/Imperial gallon and MPG factors.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  KM_PER_MILE,
  L100_FROM_US_MPG,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
} from '../mpg/calculation';
import type {
  ConsumptionUnit,
  DistanceUnit,
  EconomyUnit,
  FuelConsumptionInput,
  FuelConsumptionResult,
  FuelPriceUnit,
  FuelVolumeUnit,
} from './types';
import {
  CONSUMPTION_LABELS,
  DISCLAIMER,
  DISTANCE_LABELS,
  ECONOMY_LABELS,
  MODEL_NOTE,
  VOLUME_LABELS,
} from './types';

export { KM_PER_MILE, L100_FROM_US_MPG, LITERS_PER_IMP_GAL, LITERS_PER_US_GAL };

const METERS_PER_KM = 1000;
/** 100 × LITERS_PER_IMP_GAL / KM_PER_MILE */
export const L100_FROM_IMP_MPG = 282.4809363;

export function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = Number(n.toFixed(digits));
  return String(fixed);
}

export function toKilometers(value: number, unit: DistanceUnit): number {
  if (unit === 'km') return value;
  if (unit === 'mi') return value * KM_PER_MILE;
  return value / METERS_PER_KM;
}

export function fromKilometers(km: number, unit: DistanceUnit): number {
  if (unit === 'km') return km;
  if (unit === 'mi') return km / KM_PER_MILE;
  return km * METERS_PER_KM;
}

export function convertDistance(
  value: number,
  from: DistanceUnit,
  to: DistanceUnit
): number {
  if (from === to) return value;
  return fromKilometers(toKilometers(value, from), to);
}

export function toLiters(value: number, unit: FuelVolumeUnit): number {
  if (unit === 'L') return value;
  if (unit === 'us-gal') return value * LITERS_PER_US_GAL;
  return value * LITERS_PER_IMP_GAL;
}

export function fromLiters(liters: number, unit: FuelVolumeUnit): number {
  if (unit === 'L') return liters;
  if (unit === 'us-gal') return liters / LITERS_PER_US_GAL;
  return liters / LITERS_PER_IMP_GAL;
}

export function convertFuelVolume(
  value: number,
  from: FuelVolumeUnit,
  to: FuelVolumeUnit
): number {
  if (from === to) return value;
  return fromLiters(toLiters(value, from), to);
}

/** Any economy/consumption-style unit → L/100 km. */
export function toLitersPer100Km(
  value: number,
  unit: EconomyUnit | ConsumptionUnit
): number | null {
  if (!(value > 0) || !Number.isFinite(value)) return null;
  if (unit === 'L/100km') return value;
  if (unit === 'km/L') return 100 / value;
  if (unit === 'mi/L') return 100 / (value * KM_PER_MILE);
  if (unit === 'us-mpg') return L100_FROM_US_MPG / value;
  if (unit === 'imp-mpg') return L100_FROM_IMP_MPG / value;
  return null;
}

export function fromLitersPer100Km(
  l100: number,
  unit: EconomyUnit | ConsumptionUnit
): number | null {
  if (!(l100 > 0) || !Number.isFinite(l100)) return null;
  if (unit === 'L/100km') return l100;
  if (unit === 'km/L') return 100 / l100;
  if (unit === 'mi/L') return 100 / l100 / KM_PER_MILE;
  if (unit === 'us-mpg') return L100_FROM_US_MPG / l100;
  if (unit === 'imp-mpg') return L100_FROM_IMP_MPG / l100;
  return null;
}

export function convertEconomy(
  value: number,
  from: EconomyUnit | ConsumptionUnit,
  to: EconomyUnit | ConsumptionUnit
): number | null {
  if (from === to) return value > 0 ? value : null;
  const l100 = toLitersPer100Km(value, from);
  if (l100 == null) return null;
  return fromLitersPer100Km(l100, to);
}

export function pricePerLiter(
  price: number,
  unit: FuelPriceUnit
): number | null {
  if (!(price >= 0) || !Number.isFinite(price)) return null;
  if (unit === 'per-L') return price;
  if (unit === 'per-us-gal') return price / LITERS_PER_US_GAL;
  return price / LITERS_PER_IMP_GAL;
}

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Resolve distance (km), fuel (L), and L/100 km from last-edited fields.
 */
export function calculateFuelConsumption(
  input: FuelConsumptionInput
): FuelConsumptionResult | null {
  const d = parseNum(input.distance);
  const f = parseNum(input.fuelUsed);
  const e = parseNum(input.fuelEconomy);
  const c = parseNum(input.fuelConsumption);
  const last = input.lastEdited;

  const distOk = d != null && d > 0;
  const fuelOk = f != null && f > 0;
  const econOk = e != null && e > 0;
  const consOk = c != null && c > 0;

  let distanceKm = distOk ? toKilometers(d!, input.distanceUnit) : null;
  let fuelLiters = fuelOk ? toLiters(f!, input.fuelUsedUnit) : null;

  const l100FromEcon = econOk
    ? toLitersPer100Km(e!, input.fuelEconomyUnit)
    : null;
  const l100FromCons = consOk
    ? toLitersPer100Km(c!, input.fuelConsumptionUnit)
    : null;

  let l100: number | null = null;

  // Prefer the metric matching last edit; else derive from distance÷fuel.
  if (last === 'fuelConsumption' && l100FromCons != null) {
    l100 = l100FromCons;
  } else if (last === 'fuelEconomy' && l100FromEcon != null) {
    l100 = l100FromEcon;
  } else if (
    (last === 'distance' || last === 'fuelUsed') &&
    distanceKm != null &&
    fuelLiters != null
  ) {
    l100 = (fuelLiters / distanceKm) * 100;
  } else if (l100FromCons != null) {
    l100 = l100FromCons;
  } else if (l100FromEcon != null) {
    l100 = l100FromEcon;
  } else if (distanceKm != null && fuelLiters != null) {
    l100 = (fuelLiters / distanceKm) * 100;
  }

  if (l100 == null || !(l100 > 0)) return null;

  // Fill missing distance or fuel from the rate.
  if (distanceKm != null && fuelLiters == null) {
    fuelLiters = (distanceKm * l100) / 100;
  } else if (fuelLiters != null && distanceKm == null) {
    distanceKm = (fuelLiters * 100) / l100;
  }

  // Rate-only: still report conversions; trip uses null distance basis.
  const hasDistance = distanceKm != null && distanceKm > 0;
  const hasFuel = fuelLiters != null && fuelLiters > 0;
  const distKm = hasDistance ? distanceKm! : 0;
  const fuelL = hasFuel ? fuelLiters! : hasDistance ? (distKm * l100) / 100 : 0;

  const kmPerLiter = 100 / l100;
  const usMpg = L100_FROM_US_MPG / l100;
  const impMpg = L100_FROM_IMP_MPG / l100;
  const displayEconomy =
    fromLitersPer100Km(l100, input.fuelEconomyUnit) ?? kmPerLiter;
  const displayConsumption =
    fromLitersPer100Km(l100, input.fuelConsumptionUnit) ?? l100;

  const ppl = parseNum(input.fuelPrice);
  const priceL =
    ppl != null ? pricePerLiter(ppl, input.fuelPriceUnit) : null;
  const tripFuelLiters = hasDistance ? (distKm * l100) / 100 : null;
  const tripCost =
    tripFuelLiters != null && priceL != null && priceL >= 0
      ? tripFuelLiters * priceL
      : null;

  return {
    distanceKm: distKm,
    fuelLiters: fuelL,
    kmPerLiter,
    litersPer100Km: l100,
    usMpg,
    impMpg,
    displayDistance: hasDistance
      ? fromKilometers(distKm, input.distanceUnit)
      : 0,
    displayFuel: hasFuel
      ? fromLiters(fuelL, input.fuelUsedUnit)
      : hasDistance
        ? fromLiters(fuelL, input.fuelUsedUnit)
        : 0,
    displayEconomy,
    displayConsumption,
    tripFuelLiters,
    tripCost,
    pricePerLiter: priceL,
    steps: [
      hasDistance
        ? `Distance = ${fmt(distKm, 4)} km`
        : 'Distance not provided (rate-only conversion)',
      hasFuel || hasDistance
        ? `Fuel = ${fmt(fuelL, 4)} L`
        : 'Fuel not provided',
      `L/100 km = ${fmt(l100, 4)}`,
      `km/L = ${fmt(kmPerLiter, 4)}`,
      `US mpg ≈ ${fmt(usMpg, 2)} · Imperial mpg ≈ ${fmt(impMpg, 2)}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Sync displayed string fields from a result without fighting the active edit. */
export function applyResultToInput(
  input: FuelConsumptionInput,
  result: FuelConsumptionResult
): FuelConsumptionInput {
  const next = { ...input };
  const digits = 4;

  if (
    input.lastEdited !== 'distance' &&
    result.distanceKm > 0 &&
    (input.lastEdited === 'fuelUsed' ||
      input.lastEdited === 'fuelEconomy' ||
      input.lastEdited === 'fuelConsumption' ||
      parseNum(input.distance) != null)
  ) {
    // Only overwrite distance when it was derived or already present.
    if (
      input.lastEdited === 'fuelUsed' ||
      input.lastEdited === 'fuelEconomy' ||
      input.lastEdited === 'fuelConsumption'
    ) {
      next.distance = fmt(result.displayDistance, digits);
    }
  }

  if (input.lastEdited !== 'fuelUsed' && result.fuelLiters > 0) {
    if (
      input.lastEdited === 'distance' ||
      input.lastEdited === 'fuelEconomy' ||
      input.lastEdited === 'fuelConsumption'
    ) {
      next.fuelUsed = fmt(result.displayFuel, digits);
    }
  }

  if (input.lastEdited !== 'fuelEconomy') {
    next.fuelEconomy = fmt(result.displayEconomy, digits);
  }
  if (input.lastEdited !== 'fuelConsumption') {
    next.fuelConsumption = fmt(result.displayConsumption, digits);
  }
  return next;
}

export function formatResultSummary(
  input: FuelConsumptionInput,
  result: FuelConsumptionResult,
  pageUrl: string
): string {
  const lines = [
    'Fuel Consumption Calculator — Omega Calculators',
    '',
    `Distance: ${fmt(result.displayDistance, 3)} ${DISTANCE_LABELS[input.distanceUnit]}`,
    `Fuel used: ${fmt(result.displayFuel, 3)} ${VOLUME_LABELS[input.fuelUsedUnit]}`,
    `Fuel economy: ${fmt(result.displayEconomy, 3)} ${ECONOMY_LABELS[input.fuelEconomyUnit]}`,
    `Fuel consumption: ${fmt(result.displayConsumption, 3)} ${CONSUMPTION_LABELS[input.fuelConsumptionUnit]}`,
    `US mpg: ${fmt(result.usMpg, 2)} · Imperial mpg: ${fmt(result.impMpg, 2)}`,
  ];
  if (result.tripCost != null) {
    lines.push(
      `Trip fuel: ${fmt(result.tripFuelLiters ?? 0, 3)} L`,
      `Trip cost: ${formatCurrencyValue(result.tripCost, input.currency)}`
    );
  }
  lines.push('', MODEL_NOTE, DISCLAIMER, '', pageUrl);
  return lines.join('\n');
}
