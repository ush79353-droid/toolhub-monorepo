/**
 * Fuel distance engine — liters × km/L → km; display mi via / KM_PER_MILE.
 * Reuses fuel-consumption / mpg gallon and economy conversion helpers.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  convertFuelVolume,
  fromLiters,
  KM_PER_MILE,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
  pricePerLiter as fcPricePerLiter,
  toLiters,
  toLitersPer100Km,
  fromLitersPer100Km,
} from '../fuel-consumption/calculation';
import type {
  DistanceUnit,
  EfficiencyUnit,
  FuelDistanceInput,
  FuelDistanceResult,
  FuelVolumeUnit,
} from './types';
import {
  DISCLAIMER,
  DISTANCE_LABELS,
  EFFICIENCY_LABELS,
  MODEL_NOTE,
  VOLUME_LABELS,
} from './types';

export {
  convertFuelVolume,
  fromLiters,
  KM_PER_MILE,
  LITERS_PER_IMP_GAL,
  LITERS_PER_US_GAL,
  toLiters,
};

export function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  return String(Number(n.toFixed(digits)));
}

export function toKmPerLiter(
  value: number,
  unit: EfficiencyUnit
): number | null {
  if (!(value > 0) || !Number.isFinite(value)) return null;
  if (unit === 'km/L') return value;
  const l100 = toLitersPer100Km(value, unit);
  if (l100 == null) return null;
  return 100 / l100;
}

export function fromKmPerLiter(
  kmL: number,
  unit: EfficiencyUnit
): number | null {
  if (!(kmL > 0) || !Number.isFinite(kmL)) return null;
  if (unit === 'km/L') return kmL;
  const l100 = 100 / kmL;
  return fromLitersPer100Km(l100, unit);
}

export function convertEfficiency(
  value: number,
  from: EfficiencyUnit,
  to: EfficiencyUnit
): number | null {
  if (from === to) return value > 0 ? value : null;
  const kmL = toKmPerLiter(value, from);
  if (kmL == null) return null;
  return fromKmPerLiter(kmL, to);
}

export function convertDistance(
  value: number,
  from: DistanceUnit,
  to: DistanceUnit
): number {
  if (from === to) return value;
  if (from === 'km' && to === 'mi') return value / KM_PER_MILE;
  return value * KM_PER_MILE;
}

export function pricePerLiter(
  price: number,
  unit: FuelDistanceInput['fuelPriceUnit']
): number | null {
  return fcPricePerLiter(price, unit);
}

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function calculateFuelDistance(
  input: FuelDistanceInput
): FuelDistanceResult | null {
  const e = parseNum(input.efficiency);
  const q = parseNum(input.quantity);
  if (e == null || !(e > 0)) return null;
  if (q == null || !(q > 0)) return null;

  const kmPerLiter = toKmPerLiter(e, input.efficiencyUnit);
  if (kmPerLiter == null) return null;

  const liters = toLiters(q, input.quantityUnit);
  if (!(liters > 0)) return null;

  const distanceKm = liters * kmPerLiter;
  const distanceMi = distanceKm / KM_PER_MILE;
  const displayDistance =
    input.distanceUnit === 'km' ? distanceKm : distanceMi;

  const p = parseNum(input.fuelPrice);
  const ppl = p != null ? pricePerLiter(p, input.fuelPriceUnit) : null;
  const tripCost =
    ppl != null && ppl >= 0 ? liters * ppl : null;

  return {
    liters,
    kmPerLiter,
    distanceKm,
    distanceMi,
    displayDistance,
    tripCost,
    pricePerLiter: ppl,
    steps: [
      `Efficiency = ${fmt(kmPerLiter, 4)} km/L`,
      `Fuel = ${fmt(liters, 4)} L`,
      `Distance = ${fmt(liters, 4)} × ${fmt(kmPerLiter, 4)} = ${fmt(distanceKm, 4)} km`,
      `Miles = ${fmt(distanceMi, 4)} mi`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: FuelDistanceInput,
  result: FuelDistanceResult,
  pageUrl: string
): string {
  const lines = [
    'Fuel Distance Calculator — Omega Calculators',
    '',
    `Fuel efficiency: ${input.efficiency} ${EFFICIENCY_LABELS[input.efficiencyUnit]}`,
    `Fuel quantity: ${input.quantity} ${VOLUME_LABELS[input.quantityUnit]}`,
    `Distance: ${fmt(result.displayDistance, 3)} ${DISTANCE_LABELS[input.distanceUnit]}`,
    `(${fmt(result.distanceKm, 3)} km · ${fmt(result.distanceMi, 3)} mi)`,
  ];
  if (result.tripCost != null) {
    lines.push(
      `Trip cost: ${formatCurrencyValue(result.tripCost, input.currency)}`
    );
  }
  lines.push('', MODEL_NOTE, DISCLAIMER, '', pageUrl);
  return lines.join('\n');
}

export type { FuelVolumeUnit };
