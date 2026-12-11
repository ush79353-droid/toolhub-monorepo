import {
  footPoundsToInchPounds,
  formatTorque,
  inchPoundsToFootPounds,
} from '../../shared/torque';
import type {
  InchPoundsToFootPoundsInput,
  InchPoundsToFootPoundsResult,
} from './types';

export {
  footPoundsToInchPounds,
  formatTorque,
  inchPoundsToFootPounds,
};

export function calculateInchPoundsToFootPounds(
  input: InchPoundsToFootPoundsInput
): InchPoundsToFootPoundsResult {
  let inlbf: number;
  let ftlbf: number;

  if (input.source === 'inlbf') {
    inlbf = input.inlbf!;
    ftlbf = inchPoundsToFootPounds(inlbf);
  } else {
    ftlbf = input.ftlbf!;
    inlbf = footPoundsToInchPounds(ftlbf);
  }

  return { source: input.source, inlbf, ftlbf };
}

/** Multi-line copy/share text matching form labels and result fields. */
export function formatResultSummary(
  toolTitle: string,
  input: InchPoundsToFootPoundsInput | null,
  result: InchPoundsToFootPoundsResult | null,
  pageUrl?: string,
): string {
  if (!result || !input) return '';

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Inch-pounds: ${formatTorque(result.inlbf)} in·lbf`,
    `Foot-pounds: ${formatTorque(result.ftlbf)} ft·lbf`,
    `Conversion: ${formatTorque(result.inlbf)} in·lbf = ${formatTorque(result.ftlbf)} ft·lbf`,
  ];

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
