/**
 * Resistor Calculator — pure engines for color code, series, parallel, conductor.
 */

import {
  DISCLAIMER,
  MATERIAL_CONDUCTIVITY,
  MODEL_NOTE,
  type BandCount,
  type ColorCodeInput,
  type ColorCodeResult,
  type ConductorInput,
  type ConductorMaterial,
  type ConductorResult,
  type DiameterUnit,
  type LengthUnit,
  type NetworkResult,
  type ResistorColor,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export const COLOR_META: Readonly<
  Record<
    ResistorColor,
    {
      label: string;
      hex: string;
      digit: number | null;
      multiplier: number | null;
      tolerancePercent: number | null;
      tempCoeffPpm: number | null;
    }
  >
> = {
  black: {
    label: 'Black',
    hex: '#1a1a1a',
    digit: 0,
    multiplier: 1,
    tolerancePercent: null,
    tempCoeffPpm: null,
  },
  brown: {
    label: 'Brown',
    hex: '#8B4513',
    digit: 1,
    multiplier: 10,
    tolerancePercent: 1,
    tempCoeffPpm: 100,
  },
  red: {
    label: 'Red',
    hex: '#DC2626',
    digit: 2,
    multiplier: 100,
    tolerancePercent: 2,
    tempCoeffPpm: 50,
  },
  orange: {
    label: 'Orange',
    hex: '#F97316',
    digit: 3,
    multiplier: 1_000,
    tolerancePercent: null,
    tempCoeffPpm: 15,
  },
  yellow: {
    label: 'Yellow',
    hex: '#EAB308',
    digit: 4,
    multiplier: 10_000,
    tolerancePercent: null,
    tempCoeffPpm: 25,
  },
  green: {
    label: 'Green',
    hex: '#16A34A',
    digit: 5,
    multiplier: 100_000,
    tolerancePercent: 0.5,
    tempCoeffPpm: null,
  },
  blue: {
    label: 'Blue',
    hex: '#2563EB',
    digit: 6,
    multiplier: 1_000_000,
    tolerancePercent: 0.25,
    tempCoeffPpm: 10,
  },
  violet: {
    label: 'Violet',
    hex: '#7C3AED',
    digit: 7,
    multiplier: 10_000_000,
    tolerancePercent: 0.1,
    tempCoeffPpm: 5,
  },
  grey: {
    label: 'Grey',
    hex: '#6B7280',
    digit: 8,
    multiplier: 100_000_000,
    tolerancePercent: 0.05,
    tempCoeffPpm: null,
  },
  white: {
    label: 'White',
    hex: '#F3F4F6',
    digit: 9,
    multiplier: 1_000_000_000,
    tolerancePercent: null,
    tempCoeffPpm: null,
  },
  gold: {
    label: 'Gold',
    hex: '#D4AF37',
    digit: null,
    multiplier: 0.1,
    tolerancePercent: 5,
    tempCoeffPpm: null,
  },
  silver: {
    label: 'Silver',
    hex: '#C0C0C0',
    digit: null,
    multiplier: 0.01,
    tolerancePercent: 10,
    tempCoeffPpm: null,
  },
  none: {
    label: 'None',
    hex: '#E5E7EB',
    digit: null,
    multiplier: null,
    tolerancePercent: 20,
    tempCoeffPpm: null,
  },
};

export const DIGIT_COLORS: readonly ResistorColor[] = [
  'black',
  'brown',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'violet',
  'grey',
  'white',
];

export const MULTIPLIER_COLORS: readonly ResistorColor[] = [
  ...DIGIT_COLORS,
  'gold',
  'silver',
];

export const TOLERANCE_COLORS: readonly ResistorColor[] = [
  'brown',
  'red',
  'green',
  'blue',
  'violet',
  'grey',
  'gold',
  'silver',
  'none',
];

export const TEMP_COEFF_COLORS: readonly ResistorColor[] = [
  'brown',
  'red',
  'orange',
  'yellow',
  'blue',
  'violet',
];

export function formatOhms(ohms: number): string {
  if (!Number.isFinite(ohms)) return '—';
  const abs = Math.abs(ohms);
  if (abs >= 1e9) return `${trimNum(ohms / 1e9)} GΩ`;
  if (abs >= 1e6) return `${trimNum(ohms / 1e6)} MΩ`;
  if (abs >= 1e3) return `${trimNum(ohms / 1e3)} kΩ`;
  if (abs >= 1) return `${trimNum(ohms)} Ω`;
  if (abs >= 1e-3) return `${trimNum(ohms * 1e3)} mΩ`;
  return `${trimNum(ohms)} Ω`;
}

function trimNum(n: number): string {
  const r = Math.round(n * 1e6) / 1e6;
  if (Math.abs(r) >= 100) return String(Math.round(r * 100) / 100);
  if (Math.abs(r) >= 10) return String(Math.round(r * 1000) / 1000);
  return String(Number(r.toPrecision(6)));
}

export function getResistorDigit(color: ResistorColor): number {
  const d = COLOR_META[color].digit;
  if (d == null) throw new Error(`${COLOR_META[color].label} is not a digit band.`);
  return d;
}

export function getResistorMultiplier(color: ResistorColor): number {
  const m = COLOR_META[color].multiplier;
  if (m == null) throw new Error(`${COLOR_META[color].label} is not a multiplier.`);
  return m;
}

export function getResistorTolerance(color: ResistorColor): number | null {
  return COLOR_META[color].tolerancePercent;
}

export function getTemperatureCoefficient(color: ResistorColor): number | null {
  return COLOR_META[color].tempCoeffPpm;
}

export function getResistanceRange(
  nominal: number,
  tolerancePercent: number,
): { min: number; max: number } {
  const f = tolerancePercent / 100;
  return { min: nominal * (1 - f), max: nominal * (1 + f) };
}

export function calculateResistorColorCode(
  input: ColorCodeInput,
): ColorCodeResult {
  const { bandCount } = input;
  let significant: number;
  let multColor: ResistorColor;
  let tolColor: ResistorColor;
  let tempColor: ResistorColor | null = null;

  if (bandCount === 3) {
    significant =
      getResistorDigit(input.band1) * 10 + getResistorDigit(input.band2);
    multColor = input.multiplier;
    tolColor = 'none';
  } else if (bandCount === 4) {
    significant =
      getResistorDigit(input.band1) * 10 + getResistorDigit(input.band2);
    multColor = input.multiplier;
    tolColor = input.tolerance;
  } else {
    significant =
      getResistorDigit(input.band1) * 100 +
      getResistorDigit(input.band2) * 10 +
      getResistorDigit(input.band3);
    multColor = input.multiplier;
    tolColor = input.tolerance;
    if (bandCount === 6) tempColor = input.tempCoeff;
  }

  const multiplier = getResistorMultiplier(multColor);
  const resistanceOhms = significant * multiplier;
  const tolerancePercent = getResistorTolerance(tolColor);
  const range =
    tolerancePercent != null
      ? getResistanceRange(resistanceOhms, tolerancePercent)
      : null;
  const tempCoeffPpm =
    tempColor != null ? getTemperatureCoefficient(tempColor) : null;

  const bands: string[] = [
    COLOR_META[input.band1].label,
    COLOR_META[input.band2].label,
  ];
  if (bandCount >= 5) bands.push(COLOR_META[input.band3].label);
  bands.push(COLOR_META[multColor].label);
  if (bandCount >= 4) bands.push(COLOR_META[tolColor].label);
  if (bandCount === 6 && tempColor) bands.push(COLOR_META[tempColor].label);

  const resistanceFormatted = formatOhms(resistanceOhms);
  const toleranceLabel =
    tolerancePercent != null ? `±${tolerancePercent}%` : '—';

  return {
    resistanceOhms,
    resistanceFormatted,
    tolerancePercent,
    toleranceLabel,
    minOhms: range?.min ?? null,
    maxOhms: range?.max ?? null,
    minFormatted: range ? formatOhms(range.min) : null,
    maxFormatted: range ? formatOhms(range.max) : null,
    tempCoeffPpm,
    tempCoeffLabel: tempCoeffPpm != null ? `${tempCoeffPpm} ppm/K` : null,
    bandSummary: bands.join(' · '),
    summaryText: `Resistance: ${resistanceFormatted} ${toleranceLabel}`,
    explanation: `${bandCount}-band: ${bands.join(', ')} → ${resistanceFormatted} (${toleranceLabel}).`,
  };
}

export function parseResistanceValues(raw: string): number[] {
  const parts = raw
    .split(/[\s,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const values: number[] = [];
  for (const part of parts) {
    if (!/^\d+(\.\d+)?$/.test(part)) {
      throw new Error(`Invalid resistance value: “${part}”.`);
    }
    const n = Number(part);
    if (!(n > 0) || !Number.isFinite(n)) {
      throw new Error(`Resistance must be positive: “${part}”.`);
    }
    values.push(n);
  }
  return values;
}

export function calculateSeriesResistance(values: number[]): NetworkResult {
  if (values.length < 2) {
    throw new Error('Enter at least two resistance values.');
  }
  const total = values.reduce((s, v) => s + v, 0);
  const formula = values.map((_, i) => `R${i + 1}`).join(' + ');
  const steps = `${values.join(' + ')} = ${trimNum(total)}`;
  return {
    mode: 'series',
    values,
    totalOhms: total,
    totalFormatted: formatOhms(total),
    formula: `Rtotal = ${formula}`,
    steps,
    summaryText: `Series total: ${formatOhms(total)}`,
    explanation: `${values.length} resistors in series → ${formatOhms(total)}.`,
  };
}

export function calculateParallelResistance(values: number[]): NetworkResult {
  if (values.length < 2) {
    throw new Error('Enter at least two resistance values.');
  }
  let sumInv = 0;
  for (const v of values) {
    if (!(v > 0)) throw new Error('Parallel resistors must be positive.');
    sumInv += 1 / v;
  }
  if (!(sumInv > 0) || !Number.isFinite(sumInv)) {
    throw new Error('Unable to compute parallel resistance.');
  }
  const total = 1 / sumInv;
  const formula = `1/Rtotal = ${values.map((_, i) => `1/R${i + 1}`).join(' + ')}`;
  const steps = `1/(${values.map((v) => `1/${trimNum(v)}`).join(' + ')}) = ${trimNum(total)}`;
  return {
    mode: 'parallel',
    values,
    totalOhms: total,
    totalFormatted: formatOhms(total),
    formula,
    steps,
    summaryText: `Parallel total: ${formatOhms(total)}`,
    explanation: `${values.length} resistors in parallel → ${formatOhms(total)}.`,
  };
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'km':
      return value * 1000;
    case 'ft':
      return value * 0.3048;
    case 'in':
      return value * 0.0254;
  }
}

export function diameterToMeters(value: number, unit: DiameterUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'in':
      return value * 0.0254;
  }
}

export function calculateCrossSectionalArea(diameterM: number): number {
  if (!(diameterM > 0)) throw new Error('Diameter must be greater than zero.');
  return Math.PI * (diameterM / 2) ** 2;
}

export function getMaterialConductivity(
  material: ConductorMaterial,
): number | null {
  if (material === 'custom') return null;
  return MATERIAL_CONDUCTIVITY[material];
}

export function calculateConductorResistance(args: {
  lengthM: number;
  diameterM: number;
  conductivity: number;
  material: ConductorMaterial;
}): ConductorResult {
  if (!(args.lengthM > 0)) throw new Error('Length must be greater than zero.');
  if (!(args.conductivity > 0)) {
    throw new Error('Conductivity must be greater than zero.');
  }
  const area = calculateCrossSectionalArea(args.diameterM);
  const resistanceOhms = args.lengthM / (args.conductivity * area);
  if (!Number.isFinite(resistanceOhms)) {
    throw new Error('Unable to compute conductor resistance.');
  }
  return {
    material: args.material,
    lengthM: args.lengthM,
    diameterM: args.diameterM,
    areaM2: area,
    conductivity: args.conductivity,
    resistanceOhms,
    resistanceFormatted: formatOhms(resistanceOhms),
    summaryText: `Conductor resistance: ${formatOhms(resistanceOhms)}`,
    explanation: `R = L/(σ·A) with L=${trimNum(args.lengthM)} m, d=${trimNum(args.diameterM)} m, σ=${args.conductivity.toExponential(3)} S/m.`,
  };
}

export function calculateConductorFromInput(
  input: ConductorInput,
): ConductorResult {
  const length = Number(input.length);
  const diameter = Number(input.diameter);
  const conductivity = Number(input.conductivity);
  return calculateConductorResistance({
    lengthM: lengthToMeters(length, input.lengthUnit),
    diameterM: diameterToMeters(diameter, input.diameterUnit),
    conductivity,
    material: input.material,
  });
}

export function formatColorSummary(
  result: ColorCodeResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    result.minFormatted && result.maxFormatted
      ? `Range: ${result.minFormatted} – ${result.maxFormatted}`
      : null,
    result.tempCoeffLabel,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatNetworkSummary(
  result: NetworkResult,
  pageUrl: string,
): string {
  return [result.summaryText, result.formula, result.steps, pageUrl].join('\n');
}

export function formatConductorSummary(
  result: ConductorResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    `A = ${result.areaM2.toExponential(4)} m²`,
    pageUrl,
  ].join('\n');
}

export function bandColorsForDisplay(
  input: ColorCodeInput,
): ResistorColor[] {
  const { bandCount } = input;
  if (bandCount === 3) {
    return [input.band1, input.band2, input.multiplier];
  }
  if (bandCount === 4) {
    return [input.band1, input.band2, input.multiplier, input.tolerance];
  }
  if (bandCount === 5) {
    return [
      input.band1,
      input.band2,
      input.band3,
      input.multiplier,
      input.tolerance,
    ];
  }
  return [
    input.band1,
    input.band2,
    input.band3,
    input.multiplier,
    input.tolerance,
    input.tempCoeff,
  ];
}
