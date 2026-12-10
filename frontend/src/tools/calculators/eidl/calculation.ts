import type { EidlProgramStatus } from './types';

/**
 * Historical program metadata for the discontinued EIDL Emergency Advance.
 * This tool does not perform dynamic loan calculations as the relief program is closed.
 */
export function getEidlProgramStatus(): EidlProgramStatus {
  return {
    isExpired: true,
    programName: 'Economic Injury Disaster Loan Emergency Advance (EIDL)',
    maxAdvanceHistoricalAmount: 10000,
    currency: 'USD',
  };
}

function formatHistoricalAdvance(amount: number, currency: string): string {
  const formatted = amount.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return `${currency} ${formatted}`;
}

/** Multi-line copy/share text for the historical EIDL information panel. */
export function formatResultSummary(
  title: string,
  status: EidlProgramStatus | null,
  pageUrl?: string,
): string {
  if (!status?.isExpired) return '';
  const toolTitle = title.trim() || 'EIDL Emergency Advance';
  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Program: ${status.programName}`,
    'Status: Program closed — no new applications',
    `Historical max emergency advance: ${formatHistoricalAdvance(
      status.maxAdvanceHistoricalAmount,
      status.currency,
    )}`,
    'Context: Historical COVID-19 relief overview; use the Loan Calculator for active financing.',
  ];
  const url = pageUrl?.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}

export function buildEidlSummaryText(title: string, pageUrl?: string): string {
  return formatResultSummary(title, getEidlProgramStatus(), pageUrl);
}
