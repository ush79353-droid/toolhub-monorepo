import {
  formatTorque,
  ftLbsToNm,
  nmToFtLbs,
  otherTorqueUnitsFromNm,
} from '../../shared/torque';
import type { NmToFtLbsInput, NmToFtLbsResult, OtherUnitRow } from './types';

export { formatTorque, ftLbsToNm, nmToFtLbs };

/** Extra rows exclude the two primary fields (N·m / ft·lbf). */
function additionalTorqueUnits(nm: number): readonly OtherUnitRow[] {
  return otherTorqueUnitsFromNm(nm).filter(
    (row) => row.unit !== 'N·m' && row.unit !== 'ft·lbf'
  );
}

export function calculateNmToFtLbs(input: NmToFtLbsInput): NmToFtLbsResult {
  let nm: number;
  let ftlbf: number;

  if (input.source === 'nm') {
    nm = input.nm!;
    ftlbf = nmToFtLbs(nm);
  } else {
    ftlbf = input.ftlbf!;
    nm = ftLbsToNm(ftlbf);
  }

  return {
    source: input.source,
    nm,
    ftlbf,
    otherUnits: additionalTorqueUnits(nm),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  _input: NmToFtLbsInput,
  result: NmToFtLbsResult | null,
  pageUrl: string,
): string {
  if (!result || !Number.isFinite(result.nm) || !Number.isFinite(result.ftlbf)) {
    return '';
  }

  const nm = formatTorque(result.nm);
  const ftlbf = formatTorque(result.ftlbf);
  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Torque in newton-meters: ${nm} N·m`,
    `Torque in foot-pounds: ${ftlbf} ft·lbf`,
    `Conversion: ${nm} N·m ≈ ${ftlbf} ft·lbf`,
  ];

  const url = pageUrl.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}
