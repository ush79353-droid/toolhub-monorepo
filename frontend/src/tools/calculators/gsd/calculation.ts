/**
 * GSD Calculator — pure engine (meters internally).
 * GSD (m/px) = (A_m × S_m) / (f_m × I)
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AltitudeUnit,
  type FocalUnit,
  type GsdResult,
  type SensorUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function convertAltitudeToMeters(
  value: number,
  unit: AltitudeUnit
): number {
  switch (unit) {
    case 'm':
      return value;
    case 'km':
      return value * 1000;
    case 'ft':
      return value * 0.3048;
  }
}

export function convertFocalLengthToMeters(
  value: number,
  unit: FocalUnit
): number {
  switch (unit) {
    case 'mm':
      return value * 0.001;
    case 'cm':
      return value * 0.01;
    case 'm':
      return value;
  }
}

export function convertSensorWidthToMeters(
  value: number,
  unit: SensorUnit
): number {
  switch (unit) {
    case 'mm':
      return value * 0.001;
    case 'cm':
      return value * 0.01;
    case 'm':
      return value;
    case 'in':
      return value * 0.0254;
  }
}

export function calculateGSD(
  altitudeM: number,
  sensorM: number,
  focalM: number,
  imageWidthPx: number
): number {
  if (!(focalM > 0) || !(imageWidthPx > 0)) return NaN;
  return clean((altitudeM * sensorM) / (focalM * imageWidthPx));
}

export function calculateGroundCoverage(
  gsdMPerPx: number,
  imageWidthPx: number
): number {
  return clean(gsdMPerPx * imageWidthPx);
}

export function formatGsd(value: number, unit: string): string {
  if (!Number.isFinite(value)) return '—';
  return `${Number(value.toPrecision(6))} ${unit}`;
}

export function generateGsdResult(opts: {
  altitudeM: number;
  sensorM: number;
  focalM: number;
  imageWidthPx: number;
}): GsdResult {
  const gsdMPerPx = calculateGSD(
    opts.altitudeM,
    opts.sensorM,
    opts.focalM,
    opts.imageWidthPx
  );
  const gsdCmPerPx = clean(gsdMPerPx * 100);
  const gsdMmPerPx = clean(gsdMPerPx * 1000);
  const coverageWidthM = calculateGroundCoverage(
    gsdMPerPx,
    opts.imageWidthPx
  );

  const breakdownText = [
    `A = ${Number(opts.altitudeM.toPrecision(8))} m`,
    `S = ${Number(opts.sensorM.toPrecision(8))} m`,
    `f = ${Number(opts.focalM.toPrecision(8))} m`,
    `I = ${opts.imageWidthPx} px`,
    `GSD = (A × S) / (f × I) = ${formatGsd(gsdMPerPx, 'm/px')}`,
    `= ${formatGsd(gsdCmPerPx, 'cm/px')} = ${formatGsd(gsdMmPerPx, 'mm/px')}`,
    `Ground coverage width = GSD × I = ${formatGsd(coverageWidthM, 'm')}`,
  ].join('\n');

  return {
    gsdMPerPx,
    gsdCmPerPx,
    gsdMmPerPx,
    coverageWidthM,
    displayGsdCm: formatGsd(gsdCmPerPx, 'cm/pixel'),
    displayGsdM: formatGsd(gsdMPerPx, 'm/pixel'),
    displayGsdMm: formatGsd(gsdMmPerPx, 'mm/pixel'),
    displayCoverage: formatGsd(coverageWidthM, 'm'),
    breakdownText,
    summaryText: [
      'GSD Calculator – Ground Sample Distance',
      `GSD: ${formatGsd(gsdCmPerPx, 'cm/pixel')}`,
      `GSD: ${formatGsd(gsdMPerPx, 'm/pixel')}`,
      `Coverage width: ${formatGsd(coverageWidthM, 'm')}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: GsdResult,
  pageUrl: string
): string {
  return [result.summaryText, result.breakdownText, pageUrl].join('\n');
}
