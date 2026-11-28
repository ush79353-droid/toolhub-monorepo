/**
 * Ring size conversion — pure functions, mm base.
 * C = πD · D = C/π · nearest chart entry by diameter.
 */

import {
  CHART_SOURCE,
  RING_SIZE_CHART,
  entryCircumferenceMm,
  type RingSizeEntry,
} from './chart-data';
import type {
  RingMeasurementUnit,
  RingSizeResult,
  RingSizeSystem,
} from './types';
import { SYSTEM_LABELS } from './types';

export const MM_PER_CM = 10;
export const MM_PER_INCH = 25.4;

export function convertLengthToMm(
  value: number,
  unit: RingMeasurementUnit,
): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  return value * MM_PER_INCH;
}

export function convertMmToLength(
  mm: number,
  unit: RingMeasurementUnit,
): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  return mm / MM_PER_INCH;
}

export function convertLength(
  value: number,
  from: RingMeasurementUnit,
  to: RingMeasurementUnit,
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  mm: number,
  unit: RingMeasurementUnit,
  digits = 2,
): string {
  return `${fmt(convertMmToLength(mm, unit), digits)} ${unit}`;
}

export function diameterToCircumference(diameterMm: number): number {
  return Math.PI * diameterMm;
}

export function circumferenceToDiameter(circumferenceMm: number): number {
  return circumferenceMm / Math.PI;
}

export function getSizeLabel(
  entry: RingSizeEntry,
  system: RingSizeSystem,
): string {
  if (system === 'us-ca') return entry.usCanada;
  if (system === 'uk-au') return entry.ukAustralia;
  if (system === 'eu-iso') return entry.europeanISO;
  if (system === 'fr') return entry.french;
  if (system === 'de') return entry.german;
  if (system === 'jp') return entry.japanese;
  return entry.swiss;
}

export function listSizesForSystem(system: RingSizeSystem): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const e of RING_SIZE_CHART) {
    const label = getSizeLabel(e, system);
    if (!seen.has(label)) {
      seen.add(label);
      out.push(label);
    }
  }
  return out;
}

export function findEntryBySystemSize(
  system: RingSizeSystem,
  size: string,
): { entry: RingSizeEntry; index: number } | null {
  const needle = size.trim();
  for (let i = 0; i < RING_SIZE_CHART.length; i++) {
    if (getSizeLabel(RING_SIZE_CHART[i], system) === needle) {
      return { entry: RING_SIZE_CHART[i], index: i };
    }
  }
  return null;
}

/** Nearest chart row by absolute diameter difference. */
export function findNearestRingSize(diameterMm: number): {
  entry: RingSizeEntry;
  index: number;
  deltaMm: number;
} | null {
  if (!Number.isFinite(diameterMm) || RING_SIZE_CHART.length === 0) return null;
  let bestI = 0;
  let bestDelta = Math.abs(RING_SIZE_CHART[0].insideDiameterMm - diameterMm);
  for (let i = 1; i < RING_SIZE_CHART.length; i++) {
    const d = Math.abs(RING_SIZE_CHART[i].insideDiameterMm - diameterMm);
    if (d < bestDelta) {
      bestDelta = d;
      bestI = i;
    }
  }
  return {
    entry: RING_SIZE_CHART[bestI],
    index: bestI,
    deltaMm: diameterMm - RING_SIZE_CHART[bestI].insideDiameterMm,
  };
}

export function isDiameterInChartRange(diameterMm: number): boolean {
  const min = RING_SIZE_CHART[0].insideDiameterMm;
  const max = RING_SIZE_CHART[RING_SIZE_CHART.length - 1].insideDiameterMm;
  const pad = 0.35;
  return diameterMm >= min - pad && diameterMm <= max + pad;
}

function resultFromEntry(
  entry: RingSizeEntry,
  index: number,
  measuredDiaMm: number,
  approximate: boolean,
): RingSizeResult {
  const circ = entryCircumferenceMm(entry);
  const measuredCirc = diameterToCircumference(measuredDiaMm);
  return {
    insideDiameterMm: entry.insideDiameterMm,
    insideCircumferenceMm: circ,
    usCanada: entry.usCanada,
    ukAustralia: entry.ukAustralia,
    europeanISO: entry.europeanISO,
    french: entry.french,
    german: entry.german,
    japanese: entry.japanese,
    swiss: entry.swiss,
    matchedSizeIsApproximate: approximate,
    diameterDeltaMm: measuredDiaMm - entry.insideDiameterMm,
    circumferenceDeltaMm: measuredCirc - circ,
    chartIndex: index,
    formulaSteps: [
      `D = ${fmt(entry.insideDiameterMm, 2)} mm · C = πD = ${fmt(circ, 2)} mm`,
      `US ${entry.usCanada} · UK ${entry.ukAustralia} · EU ${entry.europeanISO} · JP ${entry.japanese}`,
      approximate
        ? `Nearest chart match (ΔD = ${fmt(measuredDiaMm - entry.insideDiameterMm, 2)} mm)`
        : 'Exact chart size selected',
    ],
    explanation: approximate
      ? `Measured ≈ ${fmt(measuredDiaMm, 2)} mm diameter (${fmt(measuredCirc, 2)} mm circ). Nearest chart size: US ${entry.usCanada} / UK ${entry.ukAustralia} / EU ${entry.europeanISO}.`
      : `Chart size US ${entry.usCanada}: inside Ø ${fmt(entry.insideDiameterMm, 2)} mm · circ ${fmt(circ, 2)} mm.`,
    warnings: approximate
      ? [
          'Equivalents are approximate — jewelers and brands may use different charts.',
        ]
      : [
          'Equivalents follow the Omega ISO-style chart — retailers may vary.',
        ],
    chartSource: CHART_SOURCE,
  };
}

export function calculateFromDiameterMm(diameterMm: number): RingSizeResult | null {
  if (!isDiameterInChartRange(diameterMm)) return null;
  const nearest = findNearestRingSize(diameterMm);
  if (!nearest) return null;
  const exact =
    Math.abs(nearest.deltaMm) < 0.05;
  return resultFromEntry(
    nearest.entry,
    nearest.index,
    diameterMm,
    !exact,
  );
}

export function calculateFromCircumferenceMm(
  circumferenceMm: number,
): RingSizeResult | null {
  return calculateFromDiameterMm(circumferenceToDiameter(circumferenceMm));
}

export function calculateFromKnownSize(
  system: RingSizeSystem,
  size: string,
): RingSizeResult | null {
  const found = findEntryBySystemSize(system, size);
  if (!found) return null;
  return resultFromEntry(
    found.entry,
    found.index,
    found.entry.insideDiameterMm,
    false,
  );
}

export function getEquivalentRingSizes(result: RingSizeResult): string {
  return [
    `US/CA ${result.usCanada}`,
    `UK/AU ${result.ukAustralia}`,
    `EU ${result.europeanISO}`,
    `FR ${result.french}`,
    `DE ${result.german}`,
    `JP ${result.japanese}`,
    `CH ${result.swiss}`,
  ].join(' · ');
}

export function systemSizeOptions(system: RingSizeSystem): string[] {
  return listSizesForSystem(system);
}

export { SYSTEM_LABELS };
