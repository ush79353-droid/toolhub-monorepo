import {
  CHART_SOURCE,
  RING_SIZE_CHART,
  entryCircumferenceMm,
  type RingSizeEntry,
} from '../ring-size/chart-data';
import {
  calculateFromDiameterMm,
  calculateFromKnownSize,
  circumferenceToDiameter,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  diameterToCircumference,
  findEntryBySystemSize,
  fmt,
  listSizesForSystem,
} from '../ring-size/calculation';
import type { RingSizeSystem } from '../ring-size/types';
import type {
  ConvertFromSystem,
  LengthUnit,
  MmToRingSizeInput,
  MmToRingSizeResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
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

export function toRingSizeSystem(system: ConvertFromSystem): RingSizeSystem {
  return system;
}

export function listSizesForConvertFrom(system: ConvertFromSystem): string[] {
  return listSizesForSystem(toRingSizeSystem(system));
}

function digitsForUnit(unit: LengthUnit): number {
  if (unit === 'in') return 4;
  if (unit === 'cm') return 3;
  return 2;
}

function parseNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function sizeLabelFromResult(
  system: ConvertFromSystem,
  r: NonNullable<ReturnType<typeof calculateFromDiameterMm>>
): string {
  if (system === 'us-ca') return r.usCanada ?? '';
  if (system === 'uk-au') return r.ukAustralia ?? '';
  if (system === 'eu-iso') return r.europeanISO ?? '';
  if (system === 'de') return r.german ?? '';
  if (system === 'fr') return r.french ?? '';
  if (system === 'jp') return r.japanese ?? '';
  return r.swiss ?? '';
}

export function buildResultFromDiameterMm(
  diameterMm: number
): MmToRingSizeResult | null {
  const nearest = calculateFromDiameterMm(diameterMm);
  if (!nearest) return null;
  const circumferenceMm = diameterToCircumference(diameterMm);
  return {
    diameterMm,
    circumferenceMm,
    usCanada: nearest.usCanada ?? '—',
    ukAustralia: nearest.ukAustralia ?? '—',
    european: nearest.europeanISO ?? '—',
    germany: nearest.german ?? '—',
    france: nearest.french ?? '—',
    switzerland: nearest.swiss ?? '—',
    japan: nearest.japanese ?? '—',
    matchedApproximate: nearest.matchedSizeIsApproximate,
    diameterDeltaMm: nearest.diameterDeltaMm,
    chartSource: CHART_SOURCE,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function applyDiameter(
  input: MmToRingSizeInput,
  raw: string
): MmToRingSizeInput {
  const next: MmToRingSizeInput = {
    ...input,
    diameter: raw,
    activeField: 'diameter',
  };
  const n = parseNumber(raw);
  if (n == null) {
    return {
      ...next,
      circumference: raw.trim() === '' ? '' : input.circumference,
      ringSize: raw.trim() === '' ? '' : input.ringSize,
    };
  }
  const diameterMm = convertLengthToMm(n, input.diameterUnit);
  const circMm = diameterToCircumference(diameterMm);
  const circ = convertMmToLength(circMm, input.circumferenceUnit);
  const nearest = calculateFromDiameterMm(diameterMm);
  return {
    ...next,
    circumference: formatDisplay(circ, digitsForUnit(input.circumferenceUnit)),
    ringSize: nearest
      ? sizeLabelFromResult(input.convertFrom, nearest)
      : input.ringSize,
  };
}

export function applyCircumference(
  input: MmToRingSizeInput,
  raw: string
): MmToRingSizeInput {
  const next: MmToRingSizeInput = {
    ...input,
    circumference: raw,
    activeField: 'circumference',
  };
  const n = parseNumber(raw);
  if (n == null) {
    return {
      ...next,
      diameter: raw.trim() === '' ? '' : input.diameter,
      ringSize: raw.trim() === '' ? '' : input.ringSize,
    };
  }
  const circMm = convertLengthToMm(n, input.circumferenceUnit);
  const diaMm = circumferenceToDiameter(circMm);
  const dia = convertMmToLength(diaMm, input.diameterUnit);
  const nearest = calculateFromDiameterMm(diaMm);
  return {
    ...next,
    diameter: formatDisplay(dia, digitsForUnit(input.diameterUnit)),
    ringSize: nearest
      ? sizeLabelFromResult(input.convertFrom, nearest)
      : input.ringSize,
  };
}

export function applyDiameterUnit(
  input: MmToRingSizeInput,
  unit: LengthUnit
): MmToRingSizeInput {
  if (unit === input.diameterUnit) return input;
  const n = parseNumber(input.diameter);
  if (n == null) return { ...input, diameterUnit: unit };
  return {
    ...input,
    diameterUnit: unit,
    diameter: formatDisplay(
      convertLength(n, input.diameterUnit, unit),
      digitsForUnit(unit)
    ),
  };
}

export function applyCircumferenceUnit(
  input: MmToRingSizeInput,
  unit: LengthUnit
): MmToRingSizeInput {
  if (unit === input.circumferenceUnit) return input;
  const n = parseNumber(input.circumference);
  if (n == null) return { ...input, circumferenceUnit: unit };
  return {
    ...input,
    circumferenceUnit: unit,
    circumference: formatDisplay(
      convertLength(n, input.circumferenceUnit, unit),
      digitsForUnit(unit)
    ),
  };
}

export function applySizeToInput(
  input: MmToRingSizeInput,
  ringSize: string
): MmToRingSizeInput {
  const found = findEntryBySystemSize(
    toRingSizeSystem(input.convertFrom),
    ringSize
  );
  if (!found) {
    return { ...input, ringSize, activeField: 'size' };
  }
  const diaMm = found.entry.insideDiameterMm;
  const circMm = entryCircumferenceMm(found.entry);
  return {
    ...input,
    ringSize,
    activeField: 'size',
    diameter: formatDisplay(
      convertMmToLength(diaMm, input.diameterUnit),
      digitsForUnit(input.diameterUnit)
    ),
    circumference: formatDisplay(
      convertMmToLength(circMm, input.circumferenceUnit),
      digitsForUnit(input.circumferenceUnit)
    ),
  };
}

export function applyConvertFromChange(
  input: MmToRingSizeInput,
  convertFrom: ConvertFromSystem
): MmToRingSizeInput {
  const next = { ...input, convertFrom };
  const n = parseNumber(input.diameter);
  if (n != null && input.diameter.trim()) {
    const diameterMm = convertLengthToMm(n, input.diameterUnit);
    const nearest = calculateFromDiameterMm(diameterMm);
    if (nearest) {
      return {
        ...next,
        ringSize: sizeLabelFromResult(convertFrom, nearest),
      };
    }
  }
  const options = listSizesForConvertFrom(convertFrom);
  return {
    ...next,
    ringSize: options.includes(input.ringSize) ? input.ringSize : '',
  };
}

export function resultFromKnownSize(
  system: ConvertFromSystem,
  size: string
): MmToRingSizeResult | null {
  const r = calculateFromKnownSize(toRingSizeSystem(system), size);
  if (!r) return null;
  return buildResultFromDiameterMm(r.insideDiameterMm);
}

export function chartRowsForTable(): readonly {
  diameterMm: number;
  circumferenceMm: number;
  ukAustralia: string;
  usCanada: string;
  european: string;
}[] {
  return RING_SIZE_CHART.map((e: RingSizeEntry) => ({
    diameterMm: e.insideDiameterMm,
    circumferenceMm: entryCircumferenceMm(e),
    ukAustralia: e.ukAustralia,
    usCanada: e.usCanada,
    european: e.europeanISO,
  }));
}

export function formatResultSummary(
  result: MmToRingSizeResult,
  pageUrl: string
): string {
  return [
    'mm to Ring Size Converter — Omega Calculators',
    '',
    `Inside diameter: ${formatDisplay(result.diameterMm, 2)} mm`,
    `Inside circumference: ${formatDisplay(result.circumferenceMm, 2)} mm`,
    '',
    `US & Canada: ${result.usCanada}`,
    `UK & Australia: ${result.ukAustralia}`,
    `European: ${result.european}`,
    `Germany: ${result.germany}`,
    `France: ${result.france}`,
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
