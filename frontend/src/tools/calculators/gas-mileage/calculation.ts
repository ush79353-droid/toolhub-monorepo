/**
 * Gas mileage from odometer delta ÷ fuel added (+ optional cost).
 */

import {
  DISCLAIMER,
  DISTANCE_UNIT_SHORT,
  FUEL_UNIT_SHORT,
  MODEL_NOTE,
  type DistanceUnit,
  type FuelUnit,
  type GasMileageInput,
  type GasMileageResult,
  type UnitTab,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export const KM_PER_MILE = 1.609344;
export const LITERS_PER_US_GAL = 3.785411784;
export const LITERS_PER_IMP_GAL = 4.54609;
/** US MPG → L/100km factor from brief */
export const US_MPG_TO_L100 = 235.214583;
export const IMP_MPG_TO_L100 = 282.480936;
export const US_TO_IMP_MPG = 1 / 1.20095;

export function convertDistance(
  value: number,
  from: DistanceUnit,
  to: DistanceUnit,
): number {
  if (from === to) return value;
  if (from === 'mi' && to === 'km') return value * KM_PER_MILE;
  return value / KM_PER_MILE;
}

export function convertFuelVolume(
  value: number,
  from: FuelUnit,
  to: FuelUnit,
): number {
  if (from === to) return value;
  const toLiters: Record<FuelUnit, number> = {
    us_gal: LITERS_PER_US_GAL,
    imp_gal: LITERS_PER_IMP_GAL,
    L: 1,
  };
  const liters = value * toLiters[from];
  return liters / toLiters[to];
}

export function usMpgToImperialMpg(usMpg: number): number {
  return usMpg * US_TO_IMP_MPG;
}

export function usMpgToL100(usMpg: number): number {
  return US_MPG_TO_L100 / usMpg;
}

export function imperialMpgToL100(impMpg: number): number {
  return IMP_MPG_TO_L100 / impMpg;
}

export function l100ToUsMpg(l100: number): number {
  return US_MPG_TO_L100 / l100;
}

export function l100ToImperialMpg(l100: number): number {
  return IMP_MPG_TO_L100 / l100;
}

export function formatMileage(value: number, digits = 6): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-4 || abs >= 1e8)) {
    return value.toExponential(4);
  }
  return String(Number(value.toPrecision(digits)));
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) throw new Error(`${label} is not a finite value.`);
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) throw new Error(`${label} must be greater than zero.`);
  return n;
}

export function calculateDistanceTraveled(
  current: number,
  previous: number,
): number {
  const c = assertFinite(current, 'Current odometer');
  const p = assertFinite(previous, 'Previous odometer');
  if (!(c > p)) {
    throw new Error('Current odometer must be greater than previous odometer.');
  }
  if (p < 0) {
    throw new Error('Previous odometer must be nonnegative.');
  }
  return c - p;
}

export function calculateGasMileage(args: {
  tab: UnitTab;
  currentOdometer: number;
  previousOdometer: number;
  distanceUnit: DistanceUnit;
  fuelAdded: number;
  fuelUnit: FuelUnit;
  fuelPrice?: number | null;
}): GasMileageResult {
  const distance = calculateDistanceTraveled(
    args.currentOdometer,
    args.previousOdometer,
  );
  const fuel = assertPositive(
    assertFinite(args.fuelAdded, 'Fuel added'),
    'Fuel added',
  );

  const distanceMiles = convertDistance(distance, args.distanceUnit, 'mi');
  const distanceKm = convertDistance(distance, args.distanceUnit, 'km');
  const fuelUsGal = convertFuelVolume(fuel, args.fuelUnit, 'us_gal');
  const fuelImpGal = convertFuelVolume(fuel, args.fuelUnit, 'imp_gal');
  const fuelLiters = convertFuelVolume(fuel, args.fuelUnit, 'L');

  const usMpg = assertPositive(
    assertFinite(distanceMiles / fuelUsGal, 'Fuel economy'),
    'Fuel economy',
  );
  const imperialMpg = usMpgToImperialMpg(usMpg);
  const litersPer100Km = usMpgToL100(usMpg);

  let primaryValue: number;
  let primaryUnit: string;
  let primaryLabel: string;

  if (args.tab === 'us') {
    primaryValue = usMpg;
    primaryUnit = 'MPG';
    primaryLabel = 'Estimated Gas Mileage';
  } else if (args.tab === 'metric') {
    primaryValue = litersPer100Km;
    primaryUnit = 'L/100km';
    primaryLabel = 'Estimated Fuel Consumption';
  } else if (args.distanceUnit === 'km' && args.fuelUnit === 'L') {
    primaryValue = litersPer100Km;
    primaryUnit = 'L/100km';
    primaryLabel = 'Estimated Fuel Consumption';
  } else if (args.fuelUnit === 'imp_gal') {
    primaryValue = imperialMpg;
    primaryUnit = 'imp MPG';
    primaryLabel = 'Estimated Gas Mileage';
  } else {
    primaryValue = usMpg;
    primaryUnit = 'MPG (US)';
    primaryLabel = 'Estimated Gas Mileage';
  }

  const price =
    args.fuelPrice != null && Number.isFinite(args.fuelPrice)
      ? args.fuelPrice
      : null;
  const fuelCost =
    price != null && price >= 0
      ? assertFinite(fuel * price, 'Fuel cost')
      : null;
  const costPerDistance =
    fuelCost != null
      ? assertFinite(fuelCost / distance, 'Cost per distance')
      : null;

  const dShort = DISTANCE_UNIT_SHORT[args.distanceUnit];
  const fShort = FUEL_UNIT_SHORT[args.fuelUnit];

  const lines = [
    `Current odometer = ${formatMileage(args.currentOdometer)} ${dShort}`,
    `Previous odometer = ${formatMileage(args.previousOdometer)} ${dShort}`,
    `Distance = ${formatMileage(args.currentOdometer)} − ${formatMileage(args.previousOdometer)} = ${formatMileage(distance)} ${dShort}`,
    `Fuel added = ${formatMileage(fuel)} ${fShort}`,
  ];

  if (args.tab === 'metric' || (args.distanceUnit === 'km' && args.fuelUnit === 'L')) {
    lines.push(
      `L/100km = (${formatMileage(fuelLiters)} / ${formatMileage(distanceKm)}) × 100 = ${formatMileage(litersPer100Km)} L/100km`,
    );
  } else {
    lines.push(
      `US MPG = ${formatMileage(distanceMiles)} mi / ${formatMileage(fuelUsGal)} US gal = ${formatMileage(usMpg)} MPG`,
    );
  }

  if (fuelCost != null && price != null) {
    lines.push(
      `Fuel cost = ${formatMileage(fuel)} × ${formatMileage(price)} = ${formatMileage(fuelCost)}`,
    );
    if (costPerDistance != null) {
      lines.push(
        `Cost per ${dShort} = ${formatMileage(fuelCost)} / ${formatMileage(distance)} = ${formatMileage(costPerDistance)}`,
      );
    }
  }

  return {
    tab: args.tab,
    distance,
    distanceUnit: args.distanceUnit,
    fuelAdded: fuel,
    fuelUnit: args.fuelUnit,
    distanceMiles,
    distanceKm,
    fuelUsGal,
    fuelImpGal,
    fuelLiters,
    usMpg,
    imperialMpg,
    litersPer100Km,
    primaryValue,
    primaryUnit,
    primaryLabel,
    fuelCost,
    costPerDistance,
    costDistanceUnit: dShort,
    fuelPrice: price,
    formulaUsed:
      args.tab === 'metric'
        ? 'L/100km = (Fuel L / Distance km) × 100'
        : 'MPG = Distance mi / Fuel US gal',
    breakdown: lines.join('\n'),
    summaryText: `${primaryLabel}: ${formatMileage(primaryValue)} ${primaryUnit}`,
  };
}

export function formatResultSummary(
  result: GasMileageResult,
  pageUrl: string,
): string {
  return [
    'Gas Mileage Calculator',
    result.summaryText,
    result.breakdown,
    pageUrl,
  ].join('\n');
}

/** Apply tab presets / convert stored values when switching systems. */
export function applyTabChange(
  input: GasMileageInput,
  nextTab: UnitTab,
): GasMileageInput {
  if (nextTab === input.tab) return input;

  const current = Number(input.currentOdometer);
  const previous = Number(input.previousOdometer);
  const fuel = Number(input.fuelAdded);
  const price = input.fuelPrice.trim() === '' ? null : Number(input.fuelPrice);

  let distanceUnit: DistanceUnit = input.distanceUnit;
  let fuelUnit: FuelUnit = input.fuelUnit;
  let currentOdometer = input.currentOdometer;
  let previousOdometer = input.previousOdometer;
  let fuelAdded = input.fuelAdded;
  let fuelPrice = input.fuelPrice;

  if (nextTab === 'us') {
    distanceUnit = 'mi';
    fuelUnit = 'us_gal';
  } else if (nextTab === 'metric') {
    distanceUnit = 'km';
    fuelUnit = 'L';
  }

  if (
    Number.isFinite(current) &&
    Number.isFinite(previous) &&
    input.distanceUnit !== distanceUnit
  ) {
    currentOdometer = String(
      Number(
        convertDistance(current, input.distanceUnit, distanceUnit).toPrecision(
          10,
        ),
      ),
    );
    previousOdometer = String(
      Number(
        convertDistance(
          previous,
          input.distanceUnit,
          distanceUnit,
        ).toPrecision(10),
      ),
    );
  }

  if (Number.isFinite(fuel) && input.fuelUnit !== fuelUnit) {
    fuelAdded = String(
      Number(
        convertFuelVolume(fuel, input.fuelUnit, fuelUnit).toPrecision(10),
      ),
    );
    // Price is per fuel unit — convert so total cost stays similar:
    // price_new = price_old * (old_volume / new_volume) for same fuel mass
    if (price != null && Number.isFinite(price) && price >= 0) {
      const oldVolFactor = convertFuelVolume(1, input.fuelUnit, 'L');
      const newVolFactor = convertFuelVolume(1, fuelUnit, 'L');
      fuelPrice = String(
        Number(((price * oldVolFactor) / newVolFactor).toPrecision(10)),
      );
    }
  }

  return {
    tab: nextTab,
    currentOdometer,
    previousOdometer,
    distanceUnit,
    fuelAdded,
    fuelUnit,
    fuelPrice,
  };
}

export function inputHasAnyValue(input: GasMileageInput): boolean {
  return (
    input.currentOdometer.trim() !== '' ||
    input.previousOdometer.trim() !== '' ||
    input.fuelAdded.trim() !== '' ||
    input.fuelPrice.trim() !== ''
  );
}
