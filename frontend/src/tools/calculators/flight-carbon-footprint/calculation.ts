import type {
  FlightCarbonFootprintInput,
  FlightCarbonFootprintResult,
} from './types';

/**
 * Omni Flight emissions:
 * co2_kg = 2 × 90 × hours × trip_factor / (occupancy%/100)
 * yearly_fraction = co2_kg / 2500
 * trip_factor: one-way=1, return=2
 * https://www.omnicalculator.com/ecology/flight-emissions
 */

export const SOURCE_NOTE =
  'Omni flight emissions: 2×90 kg CO₂·h⁻¹ scaled by trip factor and seat occupancy; yearly share vs 2,500 kg allowance.';

export const DISCLAIMER =
  'Simplified passenger CO₂ estimate — not airline-specific and does not separate non-CO₂ contrail forcing unless your source does.';

const KG_PER_HOUR_FACTOR = 2 * 90;
const YEARLY_ALLOWANCE_KG = 2500;

function round(n: number, d: number): number {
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

export function calculateFlightCarbonFootprint(
  input: FlightCarbonFootprintInput,
): FlightCarbonFootprintResult {
  const hours = parsePos(input.durationHours, 'flight duration');
  const occupancyPct = parsePos(
    input.seatOccupancyPercent,
    'seat occupancy',
  );
  if (occupancyPct > 100) {
    throw new Error('Seat occupancy cannot exceed 100%.');
  }
  const tripFactor = input.trip === 'return' ? 2 : 1;
  const occupancy = occupancyPct / 100;

  const co2Kg = (KG_PER_HOUR_FACTOR * hours * tripFactor) / occupancy;
  const yearlyAllowanceFraction = co2Kg / YEARLY_ALLOWANCE_KG;

  return {
    co2Kg: round(co2Kg, 1),
    yearlyAllowanceFraction,
    yearlyAllowancePercent: round(yearlyAllowanceFraction * 100, 1),
    interpretation: `≈ ${round(co2Kg, 1)} kg CO₂ (${input.trip === 'return' ? 'return' : 'one-way'}, ${occupancyPct}% seats) — ${round(yearlyAllowanceFraction * 100, 1)}% of a 2,500 kg yearly allowance.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
