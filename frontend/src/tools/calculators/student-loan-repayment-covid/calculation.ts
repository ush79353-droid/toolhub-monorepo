import type { StudentLoanRepaymentCovidStatus } from './types';

export const RELATED_LOAN_CALCULATOR_HREF = '/tools/loan-calculator';
export const RELATED_LOAN_CALCULATOR_LABEL = 'Loan Calculator';

/**
 * Historical metadata for the COVID-era federal student loan payment suspension notice.
 * This tool does not compute loan payments or interest — the referenced relief period has ended.
 */
export function getStudentLoanRepaymentCovidStatus(): StudentLoanRepaymentCovidStatus {
  return {
    isHistorical: true,
    programName: 'COVID-19 federal student loan payment suspension',
    historicalSuspensionEndDate: '2020-12-31',
    legislationName: 'Coronavirus Aid, Relief, and Economic Security (CARES) Act',
  };
}

function formatHistoricalEndDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Multi-line copy/share text for the historical COVID student loan notice panel. */
export function formatResultSummary(
  title: string,
  status: StudentLoanRepaymentCovidStatus | null,
  pageUrl?: string,
): string {
  if (!status?.isHistorical) return '';

  const toolTitle = title.trim() || 'Student Loan Repayment Calculator | COVID-19';
  const suspensionEnd = formatHistoricalEndDate(status.historicalSuspensionEndDate);

  const lines = [
    `${toolTitle} | Omega Calculators`,
    'Inputs: None (historical notice — no active repayment calculation)',
    `Program: ${status.programName}`,
    `Historical suspension reference end date: ${suspensionEnd}`,
    `Legislation: ${status.legislationName}`,
    'Status: Historical — COVID-era repayment calculations are no longer valid',
    'Outputs: None — does not claim current suspended payments or 0% interest',
    `Related tool: ${RELATED_LOAN_CALCULATOR_LABEL} (${RELATED_LOAN_CALCULATOR_HREF})`,
  ];

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}

export function buildStudentLoanRepaymentCovidSummaryText(
  title: string,
  pageUrl?: string,
): string {
  return formatResultSummary(title, getStudentLoanRepaymentCovidStatus(), pageUrl);
}
