import {
  CHART_SOURCE,
  RING_SIZE_CHART,
  entryCircumferenceMm,
  type RingSizeEntry,
} from '../ring-size/chart-data';
import {
  calculateFromDiameterMm,
  circumferenceToDiameter,
  diameterToCircumference,
  fmt,
} from '../ring-size/calculation';
import type { CmToRingSizeInput, CmToRingSizeResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  diameterToCircumference,
  circumferenceToDiameter,
  fmt,
  RING_SIZE_CHART,
  entryCircumferenceMm,
};

export const MM_PER_CM = 10;

export function cmToMm(cm: number): number {
  return cm * MM_PER_CM;
}

export function mmToCm(mm: number): number {
  return mm / MM_PER_CM;
}

export function calculateDiameterFromCircumferenceCm(
  circumferenceCm: number
): number {
  return circumferenceToDiameter(cmToMm(circumferenceCm)) / MM_PER_CM;
}

export function calculateCircumferenceFromDiameterCm(
  diameterCm: number
): number {
  return diameterToCircumference(cmToMm(diameterCm)) / MM_PER_CM;
}

export function formatDisplay(n: number, digits: number): string {
  return fmt(n, digits);
}

export function buildResultFromDiameterMm(
  diameterMm: number
): CmToRingSizeResult | null {
  const nearest = calculateFromDiameterMm(diameterMm);
  if (!nearest) return null;
  const circumferenceMm = diameterToCircumference(diameterMm);
  return {
    diameterMm,
    circumferenceMm,
    diameterCm: mmToCm(diameterMm),
    circumferenceCm: mmToCm(circumferenceMm),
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

export function applyCircumferenceCm(
  input: CmToRingSizeInput,
  raw: string
): CmToRingSizeInput {
  const next: CmToRingSizeInput = {
    ...input,
    circumferenceCm: raw,
    activeField: 'circumferenceCm',
  };
  const n = Number(raw.trim().replace(/,/g, ''));
  if (!Number.isFinite(n) || raw.trim() === '') {
    return { ...next, diameterCm: raw.trim() === '' ? '' : input.diameterCm };
  }
  const diameterCm = calculateDiameterFromCircumferenceCm(n);
  return {
    ...next,
    diameterCm: formatDisplay(diameterCm, 3),
  };
}

export function applyDiameterCm(
  input: CmToRingSizeInput,
  raw: string
): CmToRingSizeInput {
  const next: CmToRingSizeInput = {
    ...input,
    diameterCm: raw,
    activeField: 'diameterCm',
  };
  const n = Number(raw.trim().replace(/,/g, ''));
  if (!Number.isFinite(n) || raw.trim() === '') {
    return {
      ...next,
      circumferenceCm: raw.trim() === '' ? '' : input.circumferenceCm,
    };
  }
  const circumferenceCm = calculateCircumferenceFromDiameterCm(n);
  return {
    ...next,
    circumferenceCm: formatDisplay(circumferenceCm, 3),
  };
}

export function chartRowsForTable(): readonly {
  diameterMm: number;
  circumferenceMm: number;
  ukAustralia: string;
  usCanada: string;
}[] {
  return RING_SIZE_CHART.map((e: RingSizeEntry) => ({
    diameterMm: e.insideDiameterMm,
    circumferenceMm: entryCircumferenceMm(e),
    ukAustralia: e.ukAustralia,
    usCanada: e.usCanada,
  }));
}

export function formatResultSummary(
  result: CmToRingSizeResult,
  pageUrl: string
): string {
  return [
    'cm to Ring Size Converter — Omega Calculators',
    '',
    `Inside circumference: ${formatDisplay(result.circumferenceCm, 3)} cm (${formatDisplay(result.circumferenceMm, 2)} mm)`,
    `Inside diameter: ${formatDisplay(result.diameterCm, 3)} cm (${formatDisplay(result.diameterMm, 2)} mm)`,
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
