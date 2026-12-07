/**
 * Thread pitch / TPI (Omni construction/thread-pitch).
 * P = L / n; TPI = n / L; P = 1 / TPI (L in inches for TPI).
 * Source: https://www.omnicalculator.com/construction/thread-pitch
 */

import type { ThreadPitchResult } from './types';

export const SOURCE_NOTE =
  'Omni thread pitch: P=L/n; TPI=n/L_in; P_in=1/TPI.';

export const DISCLAIMER =
  'Educational fastener pitch estimate. Confirm with a pitch gauge for fit-critical work.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFromLengthAndThreads(
  lengthIn: number,
  threads: number,
): ThreadPitchResult {
  if (!(lengthIn > 0)) throw new Error('Length must be positive.');
  if (!(threads > 0)) throw new Error('Thread count must be positive.');
  const tpi = threads / lengthIn;
  const pitchIn = lengthIn / threads;
  return pack(lengthIn, threads, tpi, pitchIn);
}

export function calculateFromLengthAndTpi(
  lengthIn: number,
  tpi: number,
): ThreadPitchResult {
  if (!(lengthIn > 0)) throw new Error('Length must be positive.');
  if (!(tpi > 0)) throw new Error('TPI must be positive.');
  const threads = lengthIn * tpi;
  const pitchIn = 1 / tpi;
  return pack(lengthIn, threads, tpi, pitchIn);
}

export function calculateFromLengthAndPitch(
  lengthIn: number,
  pitchIn: number,
): ThreadPitchResult {
  if (!(lengthIn > 0)) throw new Error('Length must be positive.');
  if (!(pitchIn > 0)) throw new Error('Pitch must be positive.');
  const threads = lengthIn / pitchIn;
  const tpi = 1 / pitchIn;
  return pack(lengthIn, threads, tpi, pitchIn);
}

export function calculateFromThreadsAndTpi(
  threads: number,
  tpi: number,
): ThreadPitchResult {
  if (!(threads > 0)) throw new Error('Thread count must be positive.');
  if (!(tpi > 0)) throw new Error('TPI must be positive.');
  const lengthIn = threads / tpi;
  const pitchIn = 1 / tpi;
  return pack(lengthIn, threads, tpi, pitchIn);
}

export function calculateFromThreadsAndPitch(
  threads: number,
  pitchIn: number,
): ThreadPitchResult {
  if (!(threads > 0)) throw new Error('Thread count must be positive.');
  if (!(pitchIn > 0)) throw new Error('Pitch must be positive.');
  const lengthIn = threads * pitchIn;
  const tpi = 1 / pitchIn;
  return pack(lengthIn, threads, tpi, pitchIn);
}

export function calculateFromTpiOnly(tpi: number): ThreadPitchResult {
  if (!(tpi > 0)) throw new Error('TPI must be positive.');
  const pitchIn = 1 / tpi;
  return {
    lengthIn: NaN,
    threads: NaN,
    tpi: round(tpi, 6),
    pitchIn: round(pitchIn, 6),
    interpretation: `TPI ${round(tpi, 3)} → pitch ${round(pitchIn, 5)} in.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function pack(
  lengthIn: number,
  threads: number,
  tpi: number,
  pitchIn: number,
): ThreadPitchResult {
  return {
    lengthIn: round(lengthIn, 6),
    threads: round(threads, 6),
    tpi: round(tpi, 6),
    pitchIn: round(pitchIn, 6),
    interpretation: `P=${round(pitchIn, 5)} in · TPI=${round(tpi, 3)} · n=${round(threads, 3)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
