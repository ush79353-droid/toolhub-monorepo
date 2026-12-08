import type { CarVsBikeInput, CarVsBikeResult, CongestionId } from './types';
import { CONGESTION_SPEEDS } from './types';

/**
 * Omni Car vs Bike (metric / PKR denomination):
 * life_seconds_proxy hours = (2d/v_bike)×days×52.1429×years → display days = hours/24
 * CO₂ kg = (g/km)×(2d)/1000 × days × (365.25/7) × years
 * NOₓ kg same form
 * trees = CO₂_kg / years / (48×0.453592)
 * money = [(2d/100)×L/100km×price × weeks/yr + other/yr] × years
 * https://www.omnicalculator.com/ecology/car-vs-bike
 */

const WEEKS_PER_YEAR = 365.25 / 7;
const WEEKS_OMNI = 52.1429;
const LB_TO_KG = 0.453592;
const TREE_LB_PER_YEAR = 48;

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be ≥ 0.`);
  }
  return n;
}

function carSpeedKmh(input: CarVsBikeInput): number {
  if (input.congestionId === 'custom') {
    return parsePos(input.customCarSpeedKmh, 'custom car speed');
  }
  return CONGESTION_SPEEDS[input.congestionId as Exclude<CongestionId, 'custom'>];
}

export function calculateCarVsBike(input: CarVsBikeInput): CarVsBikeResult {
  const distance = parsePos(input.distanceKm, 'commute distance');
  const days = parsePos(input.daysPerWeek, 'commute days per week');
  if (days > 7) throw new Error('Days per week cannot exceed 7.');
  const bikeSpeed = parsePos(input.bikeSpeedKmh, 'biking speed');
  const years = parsePos(input.horizonYears, 'calculation horizon');
  const co2GKm = parseNonNeg(input.co2GKm, 'CO₂ emissions');
  const noxGKm = parseNonNeg(input.noxGKm, 'NOₓ emissions');
  const gasPrice = parseNonNeg(input.gasPricePkrPerL, 'gas price');
  const fuelEcon = parsePos(input.fuelEconomyLPer100Km, 'fuel economy');
  const other = parseNonNeg(input.otherExpensesPkrYear, 'other car expenses');
  void carSpeedKmh(input); // validates custom speed when selected

  const roundTripHoursPerDay = (2 * distance) / bikeSpeed;
  const cyclingHours = roundTripHoursPerDay * days * WEEKS_OMNI * years;
  const lifeExpectancyDays = cyclingHours / 24;

  const annualTripsFactor = days * WEEKS_PER_YEAR;
  const kmPerYear = 2 * distance * annualTripsFactor;
  const co2ReductionKg = (co2GKm * kmPerYear * years) / 1000;
  const noxReductionKg = (noxGKm * kmPerYear * years) / 1000;
  const treesEquivalent =
    co2ReductionKg / years / (TREE_LB_PER_YEAR * LB_TO_KG);

  const litersPerYear = (2 * distance * fuelEcon * annualTripsFactor) / 100;
  const moneySavedPkr = (litersPerYear * gasPrice + other) * years;

  return {
    lifeExpectancyDays: round(lifeExpectancyDays, 1),
    co2ReductionKg: round(co2ReductionKg, 2),
    noxReductionKg: round(noxReductionKg, 4),
    treesEquivalent: round(treesEquivalent, 4),
    moneySavedPkr: round(moneySavedPkr, 2),
    interpretation: `Over ${years} years: ≈ ${round(lifeExpectancyDays, 1)} days (Omni time proxy), ${round(co2ReductionKg, 1)} kg CO₂, ${round(moneySavedPkr, 0)} PKR.`,
    sourceNote:
      'Omni Car vs Bike: engine g/km table; life display = bike hours/24 days; trees via 48 lb CO₂/yr.',
    disclaimer:
      'Estimate only — health gains are not guaranteed; money uses entered PKR fuel price (denomination only).',
  };
}
