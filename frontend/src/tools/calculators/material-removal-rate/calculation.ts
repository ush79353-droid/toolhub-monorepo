/**
 * Material removal rate (machining), Omni / prompt formulas:
 * Turning:  MRR = Dp × Fr × Vc
 * Milling:  MRR = Dp × Dr × Vf
 * Grooving: MRR = W × Fr × Vc
 * Drilling: MRR = D × Fr × Vc / 4
 * Grinding: MRR = W × Dc × V
 *
 * Inputs yield mm³/min when using mm and mm/min (or mm/rev×mm/min) as in Omni;
 * convert to mm³/s by ÷60.
 */

import type {
  MaterialRemovalRateResult,
  MrrOperation,
  MrrOutputUnit,
} from './types';

export const SOURCE_NOTE =
  'Process MRR formulas (turning/milling/drilling/grinding/grooving) as used by Omni Material Removal Rate.';

export const DISCLAIMER =
  'Educational machining estimate. Real MRR depends on tool engagement, machine limits, and process setup.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMrrMm3PerMin(
  operation: MrrOperation,
  p: Record<string, number>,
): number {
  switch (operation) {
    case 'turning':
      return p.dp! * p.fr! * p.vc!;
    case 'milling':
      return p.dp! * p.dr! * p.vf!;
    case 'grooving':
      return p.w! * p.fr! * p.vc!;
    case 'drilling':
      return (p.d! * p.fr! * p.vc!) / 4;
    case 'grinding':
      return p.w! * p.dc! * p.v!;
    default:
      throw new Error('Unknown operation');
  }
}

export function calculateMaterialRemovalRate(input: {
  operation: MrrOperation;
  outputUnit: MrrOutputUnit;
  params: Record<string, number>;
}): MaterialRemovalRateResult {
  for (const [k, v] of Object.entries(input.params)) {
    if (!(v > 0)) throw new Error(`${k} must be positive`);
  }
  const mrrMm3PerMin = calculateMrrMm3PerMin(input.operation, input.params);
  const mrrDisplay =
    input.outputUnit === 'mm3_s' ? mrrMm3PerMin / 60 : mrrMm3PerMin;
  const unitLabel =
    input.outputUnit === 'mm3_s' ? 'mm³/s' : 'mm³/min';

  return {
    mrrMm3PerMin: round(mrrMm3PerMin, 6),
    mrrDisplay: round(mrrDisplay, 6),
    unitLabel,
    interpretation: `MRR ≈ ${round(mrrDisplay, 4)} ${unitLabel} (${input.operation}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
