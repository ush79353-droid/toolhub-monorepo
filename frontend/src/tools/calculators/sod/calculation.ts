import type { SodInput, SodResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni Sod (with waste as percent):
 * area = L×W
 * total_area = area × (1 + waste%/100)
 * roll_area = roll_length × roll_width
 * rolls = ceil(total_area / roll_area)  // purchase count
 * total_cost = total_area × price_per_m² (PKR)
 */
export function calculateSod(input: SodInput): SodResult {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const waste = parseNum(input.wastePercent);
  const rollL = parseNum(input.rollLengthM);
  const rollW = parseNum(input.rollWidthM);
  const price = parseNum(input.pricePerM2Pkr);

  if (length === null || length <= 0) throw new Error('Length must be positive.');
  if (width === null || width <= 0) throw new Error('Width must be positive.');
  if (waste === null || waste < 0) throw new Error('Waste factor cannot be negative.');
  if (rollL === null || rollL <= 0) throw new Error('Roll length must be positive.');
  if (rollW === null || rollW <= 0) throw new Error('Roll width must be positive.');
  if (price === null || price < 0) throw new Error('Enter roll price per m² (PKR).');

  const fieldAreaM2 = Math.round(length * width * 1e6) / 1e6;
  const areaWithWasteM2 =
    Math.round(fieldAreaM2 * (1 + waste / 100) * 1e6) / 1e6;
  const rollAreaM2 = Math.round(rollL * rollW * 1e6) / 1e6;
  const rollsNeeded = Math.ceil(areaWithWasteM2 / rollAreaM2 - 1e-12);
  const totalCostPkr = Math.round(areaWithWasteM2 * price * 100) / 100;

  return {
    fieldAreaM2,
    areaWithWasteM2,
    rollAreaM2,
    rollsNeeded,
    totalCostPkr,
    interpretation: `${rollsNeeded} roll(s) covering ${areaWithWasteM2} m² (incl. ${waste}% waste); cost PKR ${totalCostPkr}.`,
    sourceNote:
      'Omni Sod: area=L×W; with waste = area×(1+waste%); rolls from roll area; cost = area_with_waste × PKR/m².',
    disclaimer: 'Planning estimate — confirm roll sizes and local sod pricing.',
  };
}
