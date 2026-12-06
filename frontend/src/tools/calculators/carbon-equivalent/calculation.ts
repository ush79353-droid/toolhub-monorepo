/**
 * Steel carbon equivalents (wt %).
 *
 * CE_AWS = C + (Mn+Si)/6 + (Cr+Mo+V)/5 + (Cu+Ni)/15
 * CE_IIW = C + Mn/6 + (Cr+Mo+V)/5 + (Cu+Ni)/15
 * CE_JWES = C + Si/24 + Mn/6 + Ni/40 + Cr/5 + Mo/4 + V/14
 * Pcm = C + Si/30 + (Mn+Cu+Cr)/20 + Ni/60 + Mo/15 + V/10 + 5B
 *
 * Sources: AWS D1.1 (Si-inclusive CE); IIW Dearden–O'Neill form; JWES/WES;
 * Ito–Bessyo Pcm. Educational estimate only.
 */

import type { CarbonEquivalentResult } from './types';

export const SOURCE_NOTE =
  'CE (AWS/IIW/JWES) and Ito–Bessyo Pcm from published welding carbon-equivalent formulae (wt %).';

export const DISCLAIMER =
  'Educational estimate of weldability indicators. Not a substitute for qualified welding procedure or code review.';

export interface CarbonEquivalentNumeric {
  c: number;
  mn: number;
  si: number;
  cr: number;
  mo: number;
  v: number;
  cu: number;
  ni: number;
  b: number;
}

function round4(n: number): number {
  return Math.round(n * 1e4) / 1e4;
}

export function calculateCarbonEquivalent(
  input: CarbonEquivalentNumeric,
): CarbonEquivalentResult {
  for (const [k, val] of Object.entries(input) as [
    keyof CarbonEquivalentNumeric,
    number,
  ][]) {
    if (!Number.isFinite(val) || val < 0) {
      throw new Error(`${k.toUpperCase()} must be a non-negative number`);
    }
  }

  const { c, mn, si, cr, mo, v, cu, ni, b } = input;

  const ceAws = c + (mn + si) / 6 + (cr + mo + v) / 5 + (cu + ni) / 15;
  const ceIiw = c + mn / 6 + (cr + mo + v) / 5 + (cu + ni) / 15;
  const ceJwes =
    c + si / 24 + mn / 6 + ni / 40 + cr / 5 + mo / 4 + v / 14;
  const pcm =
    c + si / 30 + (mn + cu + cr) / 20 + ni / 60 + mo / 15 + v / 10 + 5 * b;

  let weld: string;
  if (ceIiw < 0.35) weld = 'excellent weldability (IIW guide)';
  else if (ceIiw < 0.4) weld = 'very good weldability (IIW guide)';
  else if (ceIiw < 0.45) weld = 'good weldability (IIW guide)';
  else if (ceIiw <= 0.52) weld = 'fair weldability (IIW guide)';
  else weld = 'poor weldability (IIW guide)';

  return {
    ceAws: round4(ceAws),
    ceIiw: round4(ceIiw),
    ceJwes: round4(ceJwes),
    pcm: round4(pcm),
    interpretation: `CE (IIW) ${round4(ceIiw)} wt% — ${weld}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
