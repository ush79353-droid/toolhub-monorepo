import {
  formatTorque,
  inLbsToNm,
  nmToInLbs,
  otherTorqueUnitsFromNm,
} from '../../shared/torque';
import { NEWTON_METERS_PER_INCH_POUND } from './types';
import type { NmToInLbsInput, NmToInLbsResult } from './types';

export { formatTorque, inLbsToNm, nmToInLbs };

export function calculateNmToInLbs(input: NmToInLbsInput): NmToInLbsResult {
  let nm: number;
  let inlbf: number;

  if (input.source === 'nm') {
    nm = input.nm!;
    inlbf = nmToInLbs(nm);
  } else {
    inlbf = input.inlbf!;
    nm = inLbsToNm(inlbf);
  }

  return {
    source: input.source,
    nm,
    inlbf,
    otherUnits: otherTorqueUnitsFromNm(nm),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: NmToInLbsResult | null,
  pageUrl: string,
): string {
  if (!result) return '';
  const lines = [
    `${toolTitle} | Omega Calculators`,
    result.source === 'nm'
      ? `Entered: ${formatTorque(result.nm)} N·m`
      : `Entered: ${formatTorque(result.inlbf)} in·lbf`,
    `Conversion: ${formatTorque(result.nm)} N·m ≈ ${formatTorque(result.inlbf)} in·lbf`,
    `Newton-meters: ${formatTorque(result.nm)} N·m`,
    `Inch-pounds: ${formatTorque(result.inlbf)} in·lbf`,
    result.source === 'nm'
      ? `Formula: in·lbf = N·m ÷ ${NEWTON_METERS_PER_INCH_POUND}`
      : `Formula: N·m = in·lbf × ${NEWTON_METERS_PER_INCH_POUND}`,
    pageUrl,
  ];
  return lines.join('\n');
}
