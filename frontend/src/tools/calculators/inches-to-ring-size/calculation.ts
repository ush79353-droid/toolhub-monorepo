import {
  CHART_SOURCE,
  RING_SIZE_CHART,
  entryCircumferenceMm,
  type RingSizeEntry,
} from '../ring-size/chart-data';
import {
  MM_PER_INCH,
  calculateFromDiameterMm,
  circumferenceToDiameter,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  diameterToCircumference,
  fmt,
} from '../ring-size/calculation';
import type {
  ActiveField,
  InchesToRingSizeInput,
  InchesToRingSizeResult,
  LengthUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  MM_PER_INCH,
  diameterToCircumference,
  circumferenceToDiameter,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  fmt,
  RING_SIZE_CHART,
  entryCircumferenceMm,
};

export function formatDisplay(n: number, digits: number): string {
  return fmt(n, digits);
}

export function buildResultFromDiameterMm(
  diameterMm: number
): InchesToRingSizeResult | null {
  const nearest = calculateFromDiameterMm(diameterMm);
  if (!nearest) return null;
  const circumferenceMm = diameterToCircumference(diameterMm);
  return {
    diameterMm,
    circumferenceMm,
    diameterIn: convertMmToLength(diameterMm, 'in'),
    circumferenceIn: convertMmToLength(circumferenceMm, 'in'),
    usCanada: nearest.usCanada ?? '—',
    ukAustralia: nearest.ukAustralia ?? '—',
    european: nearest.europeanISO ?? '—',
    germany: nearest.german ?? '—',
    switzerland: nearest.swiss ?? '—',
    japan: nearest.japanese ?? '—',
    matchedApproximate: nearest.matchedSizeIsApproximate,
    diameterDeltaMm: nearest.diameterDeltaMm,
    chartSource: CHART_SOURCE,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function parseNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

/** Digits for synced companion display by unit. */
function digitsForUnit(unit: LengthUnit): number {
  if (unit === 'in') return 4;
  if (unit === 'cm') return 3;
  return 2;
}

export function applyDiameter(
  input: InchesToRingSizeInput,
  raw: string
): InchesToRingSizeInput {
  const next: InchesToRingSizeInput = {
    ...input,
    diameter: raw,
    activeField: 'diameter',
  };
  const n = parseNumber(raw);
  if (n == null) {
    return {
      ...next,
      circumference: raw.trim() === '' ? '' : input.circumference,
    };
  }
  const diameterMm = convertLengthToMm(n, input.diameterUnit);
  const circMm = diameterToCircumference(diameterMm);
  const circ = convertMmToLength(circMm, input.circumferenceUnit);
  return {
    ...next,
    circumference: formatDisplay(circ, digitsForUnit(input.circumferenceUnit)),
  };
}

export function applyCircumference(
  input: InchesToRingSizeInput,
  raw: string
): InchesToRingSizeInput {
  const next: InchesToRingSizeInput = {
    ...input,
    circumference: raw,
    activeField: 'circumference',
  };
  const n = parseNumber(raw);
  if (n == null) {
    return {
      ...next,
      diameter: raw.trim() === '' ? '' : input.diameter,
    };
  }
  const circMm = convertLengthToMm(n, input.circumferenceUnit);
  const diaMm = circumferenceToDiameter(circMm);
  const dia = convertMmToLength(diaMm, input.diameterUnit);
  return {
    ...next,
    diameter: formatDisplay(dia, digitsForUnit(input.diameterUnit)),
  };
}

export function applyDiameterUnit(
  input: InchesToRingSizeInput,
  unit: LengthUnit
): InchesToRingSizeInput {
  if (unit === input.diameterUnit) return input;
  const n = parseNumber(input.diameter);
  if (n == null) {
    return { ...input, diameterUnit: unit };
  }
  const converted = convertLength(n, input.diameterUnit, unit);
  return {
    ...input,
    diameterUnit: unit,
    diameter: formatDisplay(converted, digitsForUnit(unit)),
  };
}

export function applyCircumferenceUnit(
  input: InchesToRingSizeInput,
  unit: LengthUnit
): InchesToRingSizeInput {
  if (unit === input.circumferenceUnit) return input;
  const n = parseNumber(input.circumference);
  if (n == null) {
    return { ...input, circumferenceUnit: unit };
  }
  const converted = convertLength(n, input.circumferenceUnit, unit);
  return {
    ...input,
    circumferenceUnit: unit,
    circumference: formatDisplay(converted, digitsForUnit(unit)),
  };
}

export function chartRowsForTable(): readonly {
  diameterIn: number;
  circumferenceIn: number;
  usCanada: string;
  ukAustralia: string;
}[] {
  return RING_SIZE_CHART.map((e: RingSizeEntry) => ({
    diameterIn: convertMmToLength(e.insideDiameterMm, 'in'),
    circumferenceIn: convertMmToLength(entryCircumferenceMm(e), 'in'),
    usCanada: e.usCanada,
    ukAustralia: e.ukAustralia,
  }));
}

export function formatResultSummary(
  result: InchesToRingSizeResult,
  pageUrl: string
): string {
  return [
    'Inches to Ring Size Converter — Omega Calculators',
    '',
    `Inside diameter: ${formatDisplay(result.diameterIn, 4)} in (${formatDisplay(result.diameterMm, 2)} mm)`,
    `Inside circumference: ${formatDisplay(result.circumferenceIn, 4)} in (${formatDisplay(result.circumferenceMm, 2)} mm)`,
    '',
    `US & Canada: ${result.usCanada}`,
    `UK & Australia: ${result.ukAustralia}`,
    `European: ${result.european}`,
    `Germany: ${result.germany}`,
    `Switzerland: ${result.switzerland}`,
    `Japan: ${result.japan}`,
    result.matchedApproximate
      ? 'Nearest chart match (approximate)'
      : 'Chart match',
    '',
    result.chartSource,
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export type { ActiveField };
