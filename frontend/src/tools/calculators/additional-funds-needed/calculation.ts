import { formatCurrencyValue } from '@/tools/shared/currency';
import type { AfnInput, AfnResult } from './types';

/** Round money once for display; rates and intermediate signs stay exact until here. */
export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 100) / 100;
}

/**
 * Simplified additional funds needed:
 * AFN = ΔA − ΔL − ΔRE
 *
 * Positive → external financing needed.
 * Zero → no extra external financing indicated.
 * Negative → financing surplus (do not clamp to zero).
 */
export function calculateAfn(input: AfnInput): AfnResult | null {
  const { changeInAssets: assets, changeInLiabilities: liabilities, changeInRetainedEarnings: retained } =
    input;

  if (assets === null || liabilities === null || retained === null) return null;
  if (!Number.isFinite(assets) || !Number.isFinite(liabilities) || !Number.isFinite(retained)) {
    return null;
  }

  const additionalFundsNeeded = roundMoney(assets - liabilities - retained);
  if (!Number.isFinite(additionalFundsNeeded)) return null;

  return {
    changeInAssets: assets,
    changeInLiabilities: liabilities,
    changeInRetainedEarnings: retained,
    additionalFundsNeeded,
    currency: input.currency,
  };
}

export function afnInterpretation(afn: number): 'surplus' | 'balanced' | 'needed' {
  if (afn < 0) return 'surplus';
  if (afn > 0) return 'needed';
  return 'balanced';
}

function afnInterpretationLabel(afn: number): string {
  const kind = afnInterpretation(afn);
  if (kind === 'needed') return 'External financing indicated';
  if (kind === 'surplus') return 'Financing surplus (negative AFN)';
  return 'No additional external financing indicated';
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: AfnResult,
  pageUrl?: string,
): string {
  const money = (value: number) => formatCurrencyValue(value, result.currency);
  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Currency: ${result.currency}`,
    `Change in assets: ${money(result.changeInAssets)}`,
    `Change in liabilities: ${money(result.changeInLiabilities)}`,
    `Change in retained earnings: ${money(result.changeInRetainedEarnings)}`,
    `Additional funds needed: ${money(result.additionalFundsNeeded)}`,
    `Interpretation: ${afnInterpretationLabel(result.additionalFundsNeeded)}`,
  ];
  if (pageUrl?.trim()) lines.push(pageUrl.trim());
  return lines.join('\n');
}
