/**
 * EUI Calculator — pure annual energy / floor area intensity math.
 * Internal base: kWh, m², kWh/m²/year.
 */

import {
  type AreaUnit,
  type ComparisonResult,
  type EnergyUnit,
  type EUIUnit,
  type EuiInput,
  type EuiResult,
  type SavingsResult,
  EUI_UNIT_LABELS,
} from './types';

/** Exact / high-precision constants. */
export const KWH_PER_MWH = 1000;
export const MJ_PER_KWH = 3.6;
export const KWH_PER_GJ = 1e6 / 3.6; // 277.777… 
export const KBTU_PER_KWH = 3.412141633;
export const BTU_PER_KBTU = 1000;
export const KBTU_PER_MMBTU = 1000;
export const BTU_PER_THERM = 100_000;
export const M2_PER_FT2 = 0.09290304;
export const FT2_PER_M2 = 1 / M2_PER_FT2;

export function convertEnergyToKWh(value: number, unit: EnergyUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'kWh':
      return value;
    case 'MWh':
      return value * KWH_PER_MWH;
    case 'MJ':
      return value / MJ_PER_KWH;
    case 'GJ':
      return value * KWH_PER_GJ;
    case 'Btu':
      return value / (KBTU_PER_KWH * BTU_PER_KBTU);
    case 'kBtu':
      return value / KBTU_PER_KWH;
    case 'MMBtu':
      return (value * KBTU_PER_MMBTU) / KBTU_PER_KWH;
    case 'therm':
      return (value * BTU_PER_THERM) / (KBTU_PER_KWH * BTU_PER_KBTU);
    default:
      return NaN;
  }
}

export function convertKWhToEnergyUnit(
  kWh: number,
  unit: EnergyUnit,
): number {
  if (!Number.isFinite(kWh)) return NaN;
  switch (unit) {
    case 'kWh':
      return kWh;
    case 'MWh':
      return kWh / KWH_PER_MWH;
    case 'MJ':
      return kWh * MJ_PER_KWH;
    case 'GJ':
      return kWh / KWH_PER_GJ;
    case 'Btu':
      return kWh * KBTU_PER_KWH * BTU_PER_KBTU;
    case 'kBtu':
      return kWh * KBTU_PER_KWH;
    case 'MMBtu':
      return (kWh * KBTU_PER_KWH) / KBTU_PER_MMBTU;
    case 'therm':
      return (kWh * KBTU_PER_KWH * BTU_PER_KBTU) / BTU_PER_THERM;
    default:
      return NaN;
  }
}

export function convertAreaToM2(value: number, unit: AreaUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'm2' ? value : value * M2_PER_FT2;
}

export function convertM2ToAreaUnit(m2: number, unit: AreaUnit): number {
  if (!Number.isFinite(m2)) return NaN;
  return unit === 'm2' ? m2 : m2 * FT2_PER_M2;
}

/** Convert any EUI to base kWh/m²/year. */
export function euiToKWhPerM2(value: number, unit: EUIUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'kWh/m2/year':
      return value;
    case 'kWh/ft2/year':
      return value / M2_PER_FT2;
    case 'kBtu/ft2/year':
      return convertEnergyToKWh(value, 'kBtu') / M2_PER_FT2;
    case 'MJ/m2/year':
      return value / MJ_PER_KWH;
    case 'GJ/m2/year':
      return value * KWH_PER_GJ;
    default:
      return NaN;
  }
}

export function convertEUI(
  value: number,
  from: EUIUnit,
  to: EUIUnit,
): number {
  const base = euiToKWhPerM2(value, from);
  if (!Number.isFinite(base)) return NaN;
  switch (to) {
    case 'kWh/m2/year':
      return base;
    case 'kWh/ft2/year':
      return base * M2_PER_FT2;
    case 'kBtu/ft2/year':
      return convertKWhToEnergyUnit(base * M2_PER_FT2, 'kBtu');
    case 'MJ/m2/year':
      return base * MJ_PER_KWH;
    case 'GJ/m2/year':
      return base / KWH_PER_GJ;
    default:
      return NaN;
  }
}

export function calculateEUI(
  annualEnergyKWh: number,
  floorAreaM2: number,
): number {
  if (!(floorAreaM2 > 0)) return NaN;
  return annualEnergyKWh / floorAreaM2;
}

export function calculateAnnualEnergy(
  euiKWhPerM2: number,
  floorAreaM2: number,
): number {
  return euiKWhPerM2 * floorAreaM2;
}

export function calculateFloorArea(
  annualEnergyKWh: number,
  euiKWhPerM2: number,
): number {
  if (!(euiKWhPerM2 > 0)) return NaN;
  return annualEnergyKWh / euiKWhPerM2;
}

export function compareBuildingEUI(
  euiA: number,
  euiB: number,
  unit: EUIUnit,
): ComparisonResult {
  const absoluteDiff = euiB - euiA;
  const percentDiff =
    euiA === 0 ? (euiB === 0 ? 0 : NaN) : ((euiB - euiA) / euiA) * 100;
  let interpretation: string;
  if (!Number.isFinite(percentDiff)) {
    interpretation =
      'Percentage difference undefined when Building A EUI is zero and B is not.';
  } else if (Math.abs(percentDiff) < 1e-9) {
    interpretation = 'Both buildings have the same EUI in the selected unit.';
  } else if (percentDiff < 0) {
    interpretation = `Building B uses ${fmt(Math.abs(percentDiff), 2)}% less energy per unit area than Building A (context still required).`;
  } else {
    interpretation = `Building B uses ${fmt(percentDiff, 2)}% more energy per unit area than Building A (context still required).`;
  }
  return {
    euiA,
    euiB,
    absoluteDiff,
    percentDiff,
    unit,
    interpretation,
  };
}

export function calculateEUIPercentageDifference(
  euiA: number,
  euiB: number,
): number {
  if (!(euiA > 0) && euiA !== 0) return NaN;
  if (euiA === 0) return euiB === 0 ? 0 : NaN;
  return ((euiB - euiA) / euiA) * 100;
}

export function calculateEnergySavings(opts: {
  currentEuiKWhPerM2: number;
  targetEuiKWhPerM2: number;
  floorAreaM2: number;
}): SavingsResult {
  const currentEnergyKWh = calculateAnnualEnergy(
    opts.currentEuiKWhPerM2,
    opts.floorAreaM2,
  );
  const targetEnergyKWh = calculateAnnualEnergy(
    opts.targetEuiKWhPerM2,
    opts.floorAreaM2,
  );
  const deltaKWh = currentEnergyKWh - targetEnergyKWh;
  const percentChange =
    currentEnergyKWh === 0
      ? NaN
      : (deltaKWh / currentEnergyKWh) * 100;
  return {
    currentEnergyKWh,
    targetEnergyKWh,
    deltaKWh,
    percentChange,
    isSavings: deltaKWh > 0,
    unitLabel: 'kWh/year',
  };
}

export function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function generateEUIBreakdown(opts: {
  annualEnergyDisplay: number;
  energyUnit: EnergyUnit;
  floorAreaDisplay: number;
  areaUnit: AreaUnit;
  euiDisplay: number;
  euiUnit: EUIUnit;
  euiKWhPerM2: number;
  euiKBtuPerFt2: number;
}): string[] {
  const {
    annualEnergyDisplay,
    energyUnit,
    floorAreaDisplay,
    areaUnit,
    euiDisplay,
    euiUnit,
    euiKWhPerM2,
    euiKBtuPerFt2,
  } = opts;
  return [
    `Annual energy = ${fmt(annualEnergyDisplay, 4)} ${energyUnit}/year`,
    `Floor area = ${fmt(floorAreaDisplay, 4)} ${areaUnit === 'm2' ? 'm²' : 'ft²'}`,
    `EUI = E / A = ${fmt(euiDisplay, 4)} ${EUI_UNIT_LABELS[euiUnit]}`,
    `Metric equivalent ≈ ${fmt(euiKWhPerM2, 4)} kWh/m²/year`,
    `Imperial equivalent ≈ ${fmt(euiKBtuPerFt2, 4)} kBtu/ft²/year`,
  ];
}

function parseNonNeg(
  raw: string,
  allowZero: boolean,
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e18) return NaN;
  return n;
}

export function calculateEui(input: EuiInput): EuiResult | null {
  const warnings: string[] = [
    'Lower EUI means less energy per unit area, but is not proof of better overall performance without building type, climate, occupancy, and boundary context.',
    'Combine all fuels/electricity into consistent annual energy units before calculating.',
    'Floor area usually means gross floor area per the chosen reporting standard.',
  ];

  let annualEnergyKWh = 0;
  let floorAreaM2 = 0;
  let euiKWhPerM2 = 0;
  const formulaSteps: string[] = [];

  if (input.mode === 'eui') {
    const e = parseNonNeg(input.annualEnergy, true);
    const a = parseNonNeg(input.floorArea, false);
    if (e == null || a == null || Number.isNaN(e) || Number.isNaN(a)) {
      return null;
    }
    annualEnergyKWh = convertEnergyToKWh(e, input.energyUnit);
    floorAreaM2 = convertAreaToM2(a, input.areaUnit);
    euiKWhPerM2 = calculateEUI(annualEnergyKWh, floorAreaM2);
    if (!Number.isFinite(euiKWhPerM2)) return null;
    formulaSteps.push('EUI = Annual energy / Floor area');
  } else if (input.mode === 'energy') {
    const u = parseNonNeg(input.eui, true);
    const a = parseNonNeg(input.floorArea, false);
    if (u == null || a == null || Number.isNaN(u) || Number.isNaN(a)) {
      return null;
    }
    euiKWhPerM2 = euiToKWhPerM2(u, input.euiUnit);
    floorAreaM2 = convertAreaToM2(a, input.areaUnit);
    annualEnergyKWh = calculateAnnualEnergy(euiKWhPerM2, floorAreaM2);
    formulaSteps.push('E = EUI × A');
  } else if (input.mode === 'area') {
    const e = parseNonNeg(input.annualEnergy, true);
    const u = parseNonNeg(input.eui, false);
    if (e == null || u == null || Number.isNaN(e) || Number.isNaN(u)) {
      return null;
    }
    annualEnergyKWh = convertEnergyToKWh(e, input.energyUnit);
    euiKWhPerM2 = euiToKWhPerM2(u, input.euiUnit);
    floorAreaM2 = calculateFloorArea(annualEnergyKWh, euiKWhPerM2);
    if (!Number.isFinite(floorAreaM2)) return null;
    formulaSteps.push('A = E / EUI');
  } else {
    return null;
  }

  const displayEui = convertEUI(euiKWhPerM2, 'kWh/m2/year', input.euiUnit);
  const displayEnergy = convertKWhToEnergyUnit(
    annualEnergyKWh,
    input.energyUnit,
  );
  const displayArea = convertM2ToAreaUnit(floorAreaM2, input.areaUnit);
  const euiKBtuPerFt2 = convertEUI(
    euiKWhPerM2,
    'kWh/m2/year',
    'kBtu/ft2/year',
  );
  const euiMJPerM2 = convertEUI(euiKWhPerM2, 'kWh/m2/year', 'MJ/m2/year');

  formulaSteps.push(
    ...generateEUIBreakdown({
      annualEnergyDisplay: displayEnergy,
      energyUnit: input.energyUnit,
      floorAreaDisplay: displayArea,
      areaUnit: input.areaUnit,
      euiDisplay: displayEui,
      euiUnit: input.euiUnit,
      euiKWhPerM2,
      euiKBtuPerFt2,
    }),
  );

  let comparison: ComparisonResult | null = null;
  if (input.showComparison) {
    const eA = parseNonNeg(input.energyA, true);
    const aA = parseNonNeg(input.areaA, false);
    const eB = parseNonNeg(input.energyB, true);
    const aB = parseNonNeg(input.areaB, false);
    if (
      eA != null &&
      aA != null &&
      eB != null &&
      aB != null &&
      ![eA, aA, eB, aB].some((x) => Number.isNaN(x))
    ) {
      const euiABase = calculateEUI(
        convertEnergyToKWh(eA, input.compareEnergyUnit),
        convertAreaToM2(aA, input.compareAreaUnit),
      );
      const euiBBase = calculateEUI(
        convertEnergyToKWh(eB, input.compareEnergyUnit),
        convertAreaToM2(aB, input.compareAreaUnit),
      );
      if (Number.isFinite(euiABase) && Number.isFinite(euiBBase)) {
        comparison = compareBuildingEUI(
          convertEUI(euiABase, 'kWh/m2/year', input.compareEuiUnit),
          convertEUI(euiBBase, 'kWh/m2/year', input.compareEuiUnit),
          input.compareEuiUnit,
        );
      }
    }
  }

  let savings: SavingsResult | null = null;
  if (input.showSavings) {
    const cur = parseNonNeg(input.currentEui, true);
    const tgt = parseNonNeg(input.targetEui, true);
    const area = parseNonNeg(input.savingsArea, false);
    if (
      cur != null &&
      tgt != null &&
      area != null &&
      ![cur, tgt, area].some((x) => Number.isNaN(x))
    ) {
      savings = calculateEnergySavings({
        currentEuiKWhPerM2: euiToKWhPerM2(cur, input.savingsEuiUnit),
        targetEuiKWhPerM2: euiToKWhPerM2(tgt, input.savingsEuiUnit),
        floorAreaM2: convertAreaToM2(area, input.savingsAreaUnit),
      });
    }
  }

  return {
    mode: input.mode,
    annualEnergyKWh,
    floorAreaM2,
    euiKWhPerM2,
    euiKBtuPerFt2,
    euiMJPerM2,
    displayEui,
    displayEuiUnit: input.euiUnit,
    displayEnergy,
    displayEnergyUnit: input.energyUnit,
    displayArea,
    displayAreaUnit: input.areaUnit,
    comparison,
    savings,
    buildingType: input.buildingType,
    explanation: `EUI = ${fmt(displayEui, 4)} ${EUI_UNIT_LABELS[input.euiUnit]} (${fmt(euiKWhPerM2, 4)} kWh/m²/year).`,
    warnings,
    formulaSteps,
  };
}
