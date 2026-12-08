import {
  GRAVITY,
  WATER_DENSITY,
  type HydroelectricPowerInput,
  type HydroelectricPowerResult,
} from './types';

/**
 * Omni Hydroelectric Power:
 * Q = A × v (when linked)
 * Dam: P_W = η × ρ × g × H × Q
 * Run-of-river / tidal: P_W = 0.5 × η × ρ × Q × v²
 * Revenue = tariff × (P_W/1000) × days × 24
 * η from % / 100
 * https://www.omnicalculator.com/ecology/hydroelectric-power
 */

export const SOURCE_NOTE =
  'Omni hydroelectric: dam P=ηρgHQ; kinetic P=½ηρQv²; revenue=tariff×kW×24×days (PKR/kWh).';

export const DISCLAIMER =
  'Idealized turbine estimate — real site hydrology, head losses, and capacity factors differ.';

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

export function calculateHydroelectricPower(
  input: HydroelectricPowerInput,
): HydroelectricPowerResult {
  const efficiencyPct = parsePos(input.efficiencyPercent, 'efficiency');
  if (efficiencyPct > 100) throw new Error('Efficiency cannot exceed 100%.');
  const eta = efficiencyPct / 100;
  const operatingDays = parsePos(input.operatingDays, 'operating days');
  const tariff = parsePos(input.tariffPkrPerKwh, 'tariff');

  let discharge: number;
  const areaRaw = input.areaM2.trim();
  const velRaw = input.velocityMs.trim();
  const disRaw = input.dischargeM3s.trim();

  if (disRaw) {
    discharge = parsePos(input.dischargeM3s, 'flow discharge');
  } else if (areaRaw && velRaw) {
    discharge = parsePos(input.areaM2, 'cross-sectional area') *
      parsePos(input.velocityMs, 'flow velocity');
  } else {
    throw new Error('Enter discharge, or area and velocity.');
  }

  let powerW: number;
  if (input.turbineType === 'dam') {
    const head = parsePos(input.headM, 'head');
    powerW = eta * WATER_DENSITY * GRAVITY * head * discharge;
  } else {
    const velocity = velRaw
      ? parsePos(input.velocityMs, 'flow velocity')
      : discharge / parsePos(input.areaM2, 'cross-sectional area');
    powerW = 0.5 * eta * WATER_DENSITY * discharge * velocity * velocity;
  }

  const powerKw = powerW / 1000;
  const revenuePkrPerYear = tariff * powerKw * operatingDays * 24;

  return {
    dischargeM3s: round(discharge, 4),
    powerKw: round(powerKw, 3),
    revenuePkrPerYear: round(revenuePkrPerYear, 0),
    interpretation: `${input.turbineType === 'dam' ? 'Dam' : input.turbineType === 'tidal' ? 'Tidal' : 'Run-of-river'}: ≈ ${round(powerKw, 2)} kW → PKR ${round(revenuePkrPerYear, 0).toLocaleString()}/year at ${tariff} PKR/kWh.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
