/**
 * Hoop house / greenhouse cover area and conductive heat loss (Omni).
 *
 * Gabled (verified Omni sample H1=7.5, H2=2.5, W=8, L=10 → 384.34 m²):
 *   sides = 2·L·H1
 *   ends  = 2·(W·H1 + ½·W·H2)
 *   roof  = 2·L·√((W/2)² + H2²)
 *
 * Quonset (half-cylinder, r=W/2): π·r·L + π·r²
 * Lean-to: L·H1 + 2·(W·H1 + ½·W·H2) + L·√(W²+H2²)  (no back wall)
 * Arched: 2·L·H1 + 2·(W·H1 + ½·π·(W/2)²) + (π·W/2)·L
 *
 * Heat loss = U × A × ΔT
 * Heater capacity = heat loss / (efficiency fraction)
 *
 * Prompt default polyethylene 4 mm U = 6.809 W/(m²·K).
 */

import type { GreenhouseType, HoopHouseResult } from './types';

export const SOURCE_NOTE =
  'Omni hoop house: cover surface (no floor) × U × ΔT; heater = heat loss / η.';

export const DISCLAIMER =
  'Educational greenhouse cover and heat-loss estimate — not a guaranteed heating design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function greenhouseSurfaceAreaM2(input: {
  type: GreenhouseType;
  sidewallHeightM: number;
  gableHeightM: number;
  widthM: number;
  lengthM: number;
}): number {
  const { sidewallHeightM: H1, gableHeightM: H2, widthM: W, lengthM: L } =
    input;
  if (!(H1 > 0) || !(W > 0) || !(L > 0)) {
    throw new Error('Sidewall height, width, and length must be positive');
  }

  if (input.type === 'gabled') {
    if (!(H2 > 0)) throw new Error('Gable height must be positive');
    const sides = 2 * L * H1;
    const ends = 2 * (W * H1 + 0.5 * W * H2);
    const roofRun = Math.sqrt((W / 2) ** 2 + H2 ** 2);
    const roof = 2 * L * roofRun;
    return sides + ends + roof;
  }

  if (input.type === 'quonset') {
    const r = W / 2;
    return Math.PI * r * L + Math.PI * r * r;
  }

  if (input.type === 'lean_to') {
    if (!(H2 > 0)) throw new Error('Roof rise must be positive');
    const front = L * H1;
    const ends = 2 * (W * H1 + 0.5 * W * H2);
    const roof = L * Math.sqrt(W * W + H2 * H2);
    return front + ends + roof;
  }

  // arched
  if (!(H2 >= 0)) throw new Error('Arch rise must be non-negative');
  const sides = 2 * L * H1;
  const ends = 2 * (W * H1 + 0.5 * Math.PI * (W / 2) ** 2);
  const roof = (Math.PI * W) / 2 * L;
  return sides + ends + roof;
}

export function calculateHoopHouse(input: {
  greenhouseType: GreenhouseType;
  sidewallHeightM: number;
  gableHeightM: number;
  widthM: number;
  lengthM: number;
  heatLossCoefficient: number;
  insideTempC: number;
  outsideTempC: number;
  heaterEfficiencyPercent: number | null;
  materialPricePerM2: number | null;
}): HoopHouseResult {
  if (!(input.heatLossCoefficient > 0)) {
    throw new Error('Heat-loss coefficient must be positive');
  }
  const surfaceAreaM2 = greenhouseSurfaceAreaM2({
    type: input.greenhouseType,
    sidewallHeightM: input.sidewallHeightM,
    gableHeightM: input.gableHeightM,
    widthM: input.widthM,
    lengthM: input.lengthM,
  });
  const deltaT = input.insideTempC - input.outsideTempC;
  if (!(deltaT >= 0)) {
    throw new Error('Inside temperature must be ≥ outside temperature');
  }
  const conductiveHeatLossW =
    input.heatLossCoefficient * surfaceAreaM2 * deltaT;

  let heaterCapacityW: number | null = null;
  if (
    input.heaterEfficiencyPercent !== null &&
    input.heaterEfficiencyPercent > 0
  ) {
    heaterCapacityW =
      conductiveHeatLossW / (input.heaterEfficiencyPercent / 100);
  }

  const materialCost =
    input.materialPricePerM2 === null
      ? null
      : surfaceAreaM2 * input.materialPricePerM2;

  const totalHeightM = input.sidewallHeightM + input.gableHeightM;

  return {
    totalHeightM: round(totalHeightM, 6),
    surfaceAreaM2: round(surfaceAreaM2, 4),
    heatLossCoefficient: input.heatLossCoefficient,
    conductiveHeatLossW: round(conductiveHeatLossW, 2),
    heaterCapacityW:
      heaterCapacityW === null ? null : round(heaterCapacityW, 2),
    materialCost: materialCost === null ? null : round(materialCost, 2),
    interpretation: `Cover ${round(surfaceAreaM2, 2)} m² · conductive loss ${round(conductiveHeatLossW / 1000, 2)} kW.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
