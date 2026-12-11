import { convertForce, formatForce } from '../force-converter/calculation';
import {
  NEWTONS_PER_POUND_FORCE,
  type LbsToNewtonsInput,
  type LbsToNewtonsResult,
} from './types';

export { formatForce };
export { NEWTONS_PER_POUND_FORCE };

export function poundsForceToNewtons(poundsForce: number): number {
  return convertForce(poundsForce, 'lbf', 'N');
}

export function newtonsToPoundsForce(newtons: number): number {
  return convertForce(newtons, 'N', 'lbf');
}

export function calculateLbsToNewtons(input: LbsToNewtonsInput): LbsToNewtonsResult {
  if (input.source === 'lbf') {
    const lbf = input.lbf!;
    return {
      source: 'lbf',
      lbf,
      newtons: poundsForceToNewtons(lbf),
    };
  }
  const newtons = input.newtons!;
  return {
    source: 'N',
    lbf: newtonsToPoundsForce(newtons),
    newtons,
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  title: string,
  result: LbsToNewtonsResult,
  pageUrl?: string
): string {
  const lines = [`${title} | Omega Calculators`];

  if (result.source === 'lbf') {
    lines.push(`Input (pounds-force): ${formatForce(result.lbf)} lbf`);
  } else {
    lines.push(`Input (newtons): ${formatForce(result.newtons)} N`);
  }

  lines.push(`Pounds-force: ${formatForce(result.lbf)} lbf`);
  lines.push(`Newtons: ${formatForce(result.newtons)} N`);
  lines.push(
    `Conversion: ${formatForce(result.lbf)} lbf = ${formatForce(result.newtons)} N`
  );

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
