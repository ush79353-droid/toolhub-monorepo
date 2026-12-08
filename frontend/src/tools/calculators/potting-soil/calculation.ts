import type { PottingSoilInput, PottingSoilResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function requirePositive(raw: string, label: string): number {
  const n = parseNum(raw);
  if (n === null || n <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }
  return n;
}

/** Omni: soil_rect = quantity * depth * length * width (cm³ when dims in cm). */
function rectVolumeCm3(
  length: number,
  width: number,
  depth: number,
  quantity: number,
): number {
  return quantity * depth * length * width;
}

/** Omni: soil_round = quantity * π * (diameter/2)^2 * depth */
function roundVolumeCm3(
  diameter: number,
  depth: number,
  quantity: number,
): number {
  const r = diameter / 2;
  return quantity * Math.PI * r * r * depth;
}

/**
 * Omni flower pot (truncated cone) with top/bottom diameters:
 * soil_pot = quantity * (1/3) * π * depth * ((R)^2 + R*r + (r)^2)
 * where R = d_R/2, r = d_r/2.
 */
function potVolumeCm3(
  topDiameter: number,
  bottomDiameter: number,
  depth: number,
  quantity: number,
): number {
  const R = topDiameter / 2;
  const r = bottomDiameter / 2;
  return quantity * (1 / 3) * Math.PI * depth * (R * R + R * r + r * r);
}

export function calculatePottingSoil(
  input: PottingSoilInput,
): PottingSoilResult {
  const quantity = requirePositive(input.quantity, 'Quantity');
  const depth = requirePositive(input.depthCm, 'Depth');

  let volumeCm3: number;
  if (input.shape === 'rectangular') {
    const length = requirePositive(input.lengthCm, 'Length');
    const width = requirePositive(input.widthCm, 'Width');
    volumeCm3 = rectVolumeCm3(length, width, depth, quantity);
  } else if (input.shape === 'round') {
    const diameter = requirePositive(input.diameterCm, 'Diameter');
    volumeCm3 = roundVolumeCm3(diameter, depth, quantity);
  } else {
    const top = requirePositive(input.topDiameterCm, 'Top diameter');
    const bottom = requirePositive(input.bottomDiameterCm, 'Bottom diameter');
    volumeCm3 = potVolumeCm3(top, bottom, depth, quantity);
  }

  const volumeL = Math.round((volumeCm3 / 1000) * 1000) / 1000;

  return {
    volumeCm3: Math.round(volumeCm3 * 1000) / 1000,
    volumeL,
    interpretation: `${volumeL} L of potting soil for ${quantity} container(s).`,
    sourceNote:
      'Volumes follow Omni Calculator Potting Soil (rectangular L×W×D, cylinder π(d/2)²h, truncated cone πh(R²+Rr+r²)/3); cm³÷1000 → litres.',
    disclaimer:
      'Estimate only — allow extra for settling, root balls, and drainage layers.',
  };
}
