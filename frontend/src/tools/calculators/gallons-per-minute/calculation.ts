/**
 * Gallons per minute (Omni / US gal flow).
 * flow_gpm = volume_gal / time_sec × 60
 * volume = flow × time / 60
 * time = volume × 60 / flow
 * US gallons only (not Imperial).
 */

import type { GallonsPerMinuteResult } from './types';

export const SOURCE_NOTE =
  'US gal/min: Q = V/t×60 with t in seconds; solve any missing linked value.';

export const DISCLAIMER =
  'Educational US-gallon flow conversion. Not a pump curve or hydraulic design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGallonsPerMinute(input: {
  volumeGal?: number;
  timeSec?: number;
  flowGpm?: number;
}): GallonsPerMinuteResult {
  const hasV = input.volumeGal !== undefined;
  const hasT = input.timeSec !== undefined;
  const hasQ = input.flowGpm !== undefined;
  if (Number(hasV) + Number(hasT) + Number(hasQ) < 2) {
    throw new Error('Enter any two of volume, time, and flow rate.');
  }

  let volumeGal: number;
  let timeSec: number;
  let flowGpm: number;
  let solvedField: GallonsPerMinuteResult['solvedField'];

  if (hasV && hasT && !hasQ) {
    volumeGal = input.volumeGal!;
    timeSec = input.timeSec!;
    if (!(volumeGal > 0) || !(timeSec > 0)) {
      throw new Error('Volume and time must be positive.');
    }
    flowGpm = (volumeGal / timeSec) * 60;
    solvedField = 'flowGpm';
  } else if (hasQ && hasT && !hasV) {
    flowGpm = input.flowGpm!;
    timeSec = input.timeSec!;
    if (!(flowGpm > 0) || !(timeSec > 0)) {
      throw new Error('Flow and time must be positive.');
    }
    volumeGal = (flowGpm * timeSec) / 60;
    solvedField = 'volumeGal';
  } else if (hasQ && hasV && !hasT) {
    flowGpm = input.flowGpm!;
    volumeGal = input.volumeGal!;
    if (!(flowGpm > 0) || !(volumeGal > 0)) {
      throw new Error('Flow and volume must be positive.');
    }
    timeSec = (volumeGal * 60) / flowGpm;
    solvedField = 'timeSec';
  } else {
    volumeGal = input.volumeGal!;
    timeSec = input.timeSec!;
    flowGpm = input.flowGpm!;
    if (!(timeSec > 0)) throw new Error('Time must be positive.');
    const expected = (volumeGal / timeSec) * 60;
    if (Math.abs(expected - flowGpm) > Math.max(1e-6, Math.abs(expected) * 1e-6)) {
      throw new Error('Entered values are inconsistent with Q=V/t×60.');
    }
    solvedField = 'flowGpm';
  }

  return {
    volumeGal: round(volumeGal, 6),
    timeSec: round(timeSec, 6),
    flowGpm: round(flowGpm, 6),
    solvedField,
    interpretation: `${round(flowGpm, 4)} US gal/min from ${round(volumeGal, 4)} gal in ${round(timeSec, 4)} s.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
