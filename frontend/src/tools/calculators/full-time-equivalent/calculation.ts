import type { FullTimeEquivalentResult } from './types';

/**
 * FTE = Full-time Employees + (Part-time Employees × Part-time Hours / Full-time Hours)
 * Hours are per employee over the same period (hrs/week).
 */
export function calculateFullTimeEquivalent(
  fullTimeEmployees: number,
  fullTimeHours: number,
  partTimeEmployees: number,
  partTimeHours: number
): FullTimeEquivalentResult | null {
  if (
    ![fullTimeEmployees, fullTimeHours, partTimeEmployees, partTimeHours].every(Number.isFinite)
  ) {
    return null;
  }
  if (fullTimeHours <= 0) return null;
  if (fullTimeEmployees < 0 || partTimeEmployees < 0 || partTimeHours < 0) return null;

  const fte = fullTimeEmployees + (partTimeEmployees * partTimeHours) / fullTimeHours;
  if (!Number.isFinite(fte)) return null;

  const formattedFte = Number(fte.toFixed(4)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });

  return {
    fullTimeEmployees,
    fullTimeHours,
    partTimeEmployees,
    partTimeHours,
    fte,
    formattedFte,
  };
}

function formatWeeklyHours(hours: number): string {
  if (Number.isInteger(hours)) return String(hours);
  return hours.toLocaleString('en-US', { maximumFractionDigits: 4 });
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: FullTimeEquivalentResult | null,
  pageUrl: string,
): string {
  if (!result) return '';

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Full-time employees: ${result.fullTimeEmployees} people`,
    `Full-time working hours: ${formatWeeklyHours(result.fullTimeHours)} hrs/week`,
    `Part-time employees: ${result.partTimeEmployees} people`,
    `Part-time working hours: ${formatWeeklyHours(result.partTimeHours)} hrs/week`,
    `Full time equivalent: ${result.formattedFte} FTE`,
  ];

  const url = pageUrl.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}
