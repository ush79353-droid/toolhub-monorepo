import {
  CHART_SOURCE,
  entryCircumferenceMm,
} from '../ring-size/chart-data';
import {
  calculateFromDiameterMm,
  calculateFromKnownSize,
  circumferenceToDiameter,
  diameterToCircumference,
  findEntryBySystemSize,
  fmt,
  listSizesForSystem,
} from '../ring-size/calculation';
import type { RingSizeSystem } from '../ring-size/types';
import type {
  CmToMmRingSizeInput,
  CmToMmRingSizeResult,
  ConvertFromSystem,
  MeasurementField,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  diameterToCircumference,
  circumferenceToDiameter,
  fmt,
};

export const MM_PER_CM = 10;

export function cmToMm(cm: number): number {
  return cm * MM_PER_CM;
}

export function mmToCm(mm: number): number {
  return mm / MM_PER_CM;
}

export function toRingSizeSystem(
  system: ConvertFromSystem
): RingSizeSystem {
  if (system === 'fr-ru') return 'fr';
  return system;
}

export function listSizesForConvertFrom(
  system: ConvertFromSystem
): string[] {
  return listSizesForSystem(toRingSizeSystem(system));
}

export function formatDisplay(n: number, digits: number): string {
  return fmt(n, digits);
}

export function measurementsFromDiameterMm(diameterMm: number): {
  diameterCm: number;
  diameterMm: number;
  circumferenceCm: number;
  circumferenceMm: number;
} {
  const circumferenceMm = diameterToCircumference(diameterMm);
  return {
    diameterMm,
    diameterCm: mmToCm(diameterMm),
    circumferenceMm,
    circumferenceCm: mmToCm(circumferenceMm),
  };
}

export function diameterMmFromField(
  field: MeasurementField,
  value: number
): number {
  switch (field) {
    case 'diameterCm':
      return cmToMm(value);
    case 'diameterMm':
      return value;
    case 'circumferenceCm':
      return circumferenceToDiameter(cmToMm(value));
    case 'circumferenceMm':
      return circumferenceToDiameter(value);
  }
}

export function applyMeasurementToInput(
  input: CmToMmRingSizeInput,
  field: MeasurementField,
  raw: string
): CmToMmRingSizeInput {
  const next: CmToMmRingSizeInput = {
    ...input,
    [field]: raw,
    lastEdited: field,
  };

  const n = Number(raw.trim().replace(/,/g, ''));
  if (!Number.isFinite(n) || raw.trim() === '') {
    // Clear companions when active field emptied.
    if (raw.trim() === '') {
      return {
        ...next,
        diameterCm: field === 'diameterCm' ? raw : '',
        diameterMm: field === 'diameterMm' ? raw : '',
        circumferenceCm: field === 'circumferenceCm' ? raw : '',
        circumferenceMm: field === 'circumferenceMm' ? raw : '',
        ringSize: '',
      };
    }
    return next;
  }

  const diameterMm = diameterMmFromField(field, n);
  const m = measurementsFromDiameterMm(diameterMm);
  const nearest = calculateFromDiameterMm(diameterMm);

  return {
    ...next,
    diameterCm:
      field === 'diameterCm' ? raw : formatDisplay(m.diameterCm, 3),
    diameterMm:
      field === 'diameterMm' ? raw : formatDisplay(m.diameterMm, 2),
    circumferenceCm:
      field === 'circumferenceCm'
        ? raw
        : formatDisplay(m.circumferenceCm, 3),
    circumferenceMm:
      field === 'circumferenceMm'
        ? raw
        : formatDisplay(m.circumferenceMm, 2),
    ringSize: nearest
      ? sizeLabelFromResult(input.convertFrom, nearest)
      : input.ringSize,
  };
}

function sizeLabelFromResult(
  system: ConvertFromSystem,
  r: NonNullable<ReturnType<typeof calculateFromDiameterMm>>
): string {
  if (system === 'us-ca') return r.usCanada ?? '';
  if (system === 'uk-au') return r.ukAustralia ?? '';
  if (system === 'fr-ru') return r.french ?? '';
  if (system === 'de') return r.german ?? '';
  if (system === 'jp') return r.japanese ?? '';
  return r.swiss ?? '';
}

export function applySizeToInput(
  input: CmToMmRingSizeInput,
  ringSize: string
): CmToMmRingSizeInput {
  const found = findEntryBySystemSize(
    toRingSizeSystem(input.convertFrom),
    ringSize
  );
  if (!found) {
    return { ...input, ringSize, lastEdited: 'size' };
  }
  const m = measurementsFromDiameterMm(found.entry.insideDiameterMm);
  return {
    ...input,
    ringSize,
    lastEdited: 'size',
    diameterCm: formatDisplay(m.diameterCm, 3),
    diameterMm: formatDisplay(m.diameterMm, 2),
    circumferenceCm: formatDisplay(m.circumferenceCm, 3),
    circumferenceMm: formatDisplay(m.circumferenceMm, 2),
  };
}

export function applyConvertFromChange(
  input: CmToMmRingSizeInput,
  convertFrom: ConvertFromSystem
): CmToMmRingSizeInput {
  const next = { ...input, convertFrom };
  // Prefer keeping physical measurement; refresh size label from diameter.
  const dia = Number(input.diameterMm.replace(/,/g, ''));
  if (Number.isFinite(dia) && input.diameterMm.trim()) {
    const nearest = calculateFromDiameterMm(dia);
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

export function buildResult(
  diameterMm: number
): CmToMmRingSizeResult | null {
  const m = measurementsFromDiameterMm(diameterMm);
  const nearest = calculateFromDiameterMm(diameterMm);
  if (!nearest) return null;
  return {
    diameterCm: m.diameterCm,
    diameterMm: m.diameterMm,
    circumferenceCm: m.circumferenceCm,
    circumferenceMm: m.circumferenceMm,
    usCanada: nearest.usCanada ?? '—',
    ukAustralia: nearest.ukAustralia ?? '—',
    franceRussia: nearest.french ?? '—',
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

export function resultFromKnownSize(
  system: ConvertFromSystem,
  size: string
): CmToMmRingSizeResult | null {
  const r = calculateFromKnownSize(toRingSizeSystem(system), size);
  if (!r) return null;
  return buildResult(r.insideDiameterMm);
}

export function formatResultSummary(
  result: CmToMmRingSizeResult,
  pageUrl: string
): string {
  return [
    'cm to mm Ring Size Converter — Omega Calculators',
    '',
    `Inside diameter: ${formatDisplay(result.diameterCm, 3)} cm (${formatDisplay(result.diameterMm, 2)} mm)`,
    `Inside circumference: ${formatDisplay(result.circumferenceCm, 3)} cm (${formatDisplay(result.circumferenceMm, 2)} mm)`,
    '',
    `US & Canada: ${result.usCanada}`,
    `UK & Australia: ${result.ukAustralia}`,
    `France & Russia: ${result.franceRussia}`,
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

export { entryCircumferenceMm, findEntryBySystemSize };
