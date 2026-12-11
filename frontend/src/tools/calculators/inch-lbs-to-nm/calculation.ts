import {
  formatTorque,
  inLbsToNm,
  nmToInLbs,
  otherTorqueUnitsFromNm,
} from '../../shared/torque';
import type { InchLbsToNmInput, InchLbsToNmResult } from './types';

export { formatTorque, inLbsToNm, nmToInLbs };
export { inchPoundsToNm, nmToInchPounds } from '../../shared/torque';

export function calculateInchLbsToNm(input: InchLbsToNmInput): InchLbsToNmResult {
  let inlbf: number;
  let nm: number;

  if (input.source === 'inlbf') {
    inlbf = input.inlbf!;
    nm = inLbsToNm(inlbf);
  } else {
    nm = input.nm!;
    inlbf = nmToInLbs(nm);
  }

  return {
    source: input.source,
    inlbf,
    nm,
    otherUnits: otherTorqueUnitsFromNm(nm),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  title: string,
  result: InchLbsToNmResult,
  pageUrl?: string
): string {
  const lines = [`${title} | Omega Calculators`];

  if (result.source === 'inlbf') {
    lines.push(`Input: ${formatTorque(result.inlbf)} in·lbf`);
  } else {
    lines.push(`Input: ${formatTorque(result.nm)} N·m`);
  }

  lines.push(`Inch-pounds: ${formatTorque(result.inlbf)} in·lbf`);
  lines.push(`Newton-meters: ${formatTorque(result.nm)} N·m`);
  lines.push(
    `Conversion: ${formatTorque(result.inlbf)} in·lbf ≈ ${formatTorque(result.nm)} N·m`
  );

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
