/**
 * Fuel mileage engine — km ÷ L → km/L; display via economy conversion helpers.
 * Reuses fuel-consumption gallon / distance / price helpers.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  convertDistance,
  convertEconomy,
  convertFuelVolume,
  fromKilometers,
  fromLiters,
  fromLitersPer100Km,
  KM_PER_MILE,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
  pricePerLiter as fcPricePerLiter,
  toKilometers,
  toLiters,
  toLitersPer100Km,
} from '../fuel-consumption/calculation';
import type {
  ConsumptionUnit,
  DistanceUnit,
  FuelMileageInput,
  FuelMileageResult,
  FuelVolumeUnit,
  MileageUnit,
} from './types';
import {
  CONSUMPTION_LABELS,
  DISCLAIMER,
  DISTANCE_LABELS,
  MILEAGE_LABELS,
  MODEL_NOTE,
  VOLUME_LABELS,
} from './types';

export {
  convertDistance,
  convertEconomy,
  convertFuelVolume,
  fromKilometers,
  fromLiters,
  KM_PER_MILE,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
  toKilometers,
  toLiters,
};

export function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  return String(Number(n.toFixed(digits)));
}

/** MileageUnit ↔ fuel-consumption EconomyUnit (same string keys). */
export function toKmPerLiter(
  value: number,
  unit: MileageUnit
): number | null {
  if (!(value > 0) || !Number.isFinite(value)) return null;
  if (unit === 'km/L') return value;
  const l100 = toLitersPer100Km(value, unit);
  if (l100 == null) return null;
  return 100 / l100;
}

export function fromKmPerLiter(
  kmL: number,
  unit: MileageUnit
): number | null {
  if (!(kmL > 0) || !Number.isFinite(kmL)) return null;
  if (unit === 'km/L') return kmL;
  const l100 = 100 / kmL;
  return fromLitersPer100Km(l100, unit);
}

export function convertMileage(
  value: number,
  from: MileageUnit,
  to: MileageUnit
): number | null {
  return convertEconomy(value, from, to);
}

export function pricePerLiter(
  price: number,
  unit: FuelMileageInput['fuelPriceUnit']
): number | null {
  return fcPricePerLiter(price, unit);
}

/** Consumption display from liters + distance. */
export function consumptionInUnit(
  liters: number,
  distanceKm: number,
  unit: ConsumptionUnit
): number | null {
  if (!(liters > 0) || !(distanceKm > 0)) return null;
  const l100km = (liters / distanceKm) * 100;
  if (unit === 'L/100km') return l100km;
  const distanceMi = distanceKm / KM_PER_MILE;
  if (unit === 'L/100mi') return (liters / distanceMi) * 100;
  const usGal = liters / LITERS_PER_US_GAL;
  if (unit === 'us-gal/100mi') return (usGal / distanceMi) * 100;
  const impGal = liters / LITERS_PER_IMP_GAL;
  return (impGal / distanceMi) * 100;
}

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function calculateFuelMileage(
  input: FuelMileageInput
): FuelMileageResult | null {
  const d = parseNum(input.distance);
  const f = parseNum(input.fuelUsed);
  if (d == null || !(d > 0)) return null;
  if (f == null || !(f > 0)) return null;

  const distanceKm = toKilometers(d, input.distanceUnit);
  const liters = toLiters(f, input.fuelUsedUnit);
  if (!(distanceKm > 0) || !(liters > 0)) return null;

  const kmPerLiter = distanceKm / liters;
  if (!(kmPerLiter > 0) || !Number.isFinite(kmPerLiter)) return null;

  const displayMileage = fromKmPerLiter(kmPerLiter, input.mileageUnit);
  if (displayMileage == null) return null;

  const litersPer100Km = 100 / kmPerLiter;
  const displayConsumption = consumptionInUnit(
    liters,
    distanceKm,
    input.consumptionUnit
  );
  if (displayConsumption == null) return null;

  const distanceMi = distanceKm / KM_PER_MILE;

  const p = parseNum(input.fuelPrice);
  const ppl = p != null ? pricePerLiter(p, input.fuelPriceUnit) : null;
  const tripCost = ppl != null && ppl >= 0 ? liters * ppl : null;

  return {
    distanceKm,
    distanceMi,
    liters,
    kmPerLiter,
    displayMileage,
    litersPer100Km,
    displayConsumption,
    tripCost,
    pricePerLiter: ppl,
    steps: [
      `Distance = ${fmt(distanceKm, 4)} km`,
      `Fuel = ${fmt(liters, 4)} L`,
      `km/L = ${fmt(distanceKm, 4)} ÷ ${fmt(liters, 4)} = ${fmt(kmPerLiter, 4)}`,
      `L/100 km = ${fmt(litersPer100Km, 4)}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: FuelMileageInput,
  result: FuelMileageResult,
  pageUrl: string
): string {
  const lines = [
    'Fuel Mileage Calculator — Omega Calculators',
    '',
    `Distance traveled: ${input.distance} ${DISTANCE_LABELS[input.distanceUnit]}`,
    `Fuel used: ${input.fuelUsed} ${VOLUME_LABELS[input.fuelUsedUnit]}`,
    `Fuel mileage: ${fmt(result.displayMileage, 3)} ${MILEAGE_LABELS[input.mileageUnit]}`,
    `Fuel consumption: ${fmt(result.displayConsumption, 3)} ${CONSUMPTION_LABELS[input.consumptionUnit]}`,
  ];
  if (result.tripCost != null) {
    lines.push(
      `Trip cost: ${formatCurrencyValue(result.tripCost, input.currency)}`
    );
  }
  lines.push('', MODEL_NOTE, DISCLAIMER, '', pageUrl);
  return lines.join('\n');
}

export type { DistanceUnit, FuelVolumeUnit, MileageUnit };
