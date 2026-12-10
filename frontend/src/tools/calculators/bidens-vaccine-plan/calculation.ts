/**
 * Biden's Vaccine Plan — archival notice only.
 *
 * No inputs, defaults, numeric outputs, live progress, or calculation engine.
 * Historical US context: early-2021 goal to vaccinate at least 70% of U.S.
 * adults with at least one COVID-19 dose around Independence Day, after the
 * administration's initial manufacturing / dosing ramp (including the
 * “100 million shots in 100 days” framing).
 *
 * Source framing: White House COVID-19 response materials (2021); archived
 * public calculator notice wording preserved from the reference screenshot.
 */

import { ARCHIVE_NOTICE, type BidensVaccinePlanResult } from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical White House COVID-19 vaccination goals (2021). Calculations retired after initial manufacturing phase.';

const HISTORICAL_CONTEXT =
  'Historical context: U.S. adult first-dose coverage goals around Independence Day 2021 (commonly cited ≈70% of adults with ≥1 dose), following the early manufacturing ramp including the “100 million shots in 100 days” framing.';

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: BidensVaccinePlanResult | null | undefined,
  pageUrl?: string,
): string {
  const notice = result?.archiveNotice?.trim();
  if (!notice) return '';

  const title = toolTitle.trim() || "Biden's Vaccine Plan Calculator";
  const lines = [
    `${title} | Omega Calculators`,
    'Inputs: None (archived — historical article only)',
    'Status: Archived calculator',
    `Notice: ${notice}`,
    HISTORICAL_CONTEXT,
    'Live outputs: None — no progress meters, coverage percentages, or dose estimates',
    SOURCE_NOTE,
  ];
  const url = pageUrl?.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}

/** @deprecated Prefer formatResultSummary — kept for tests and validation wiring. */
export function buildBidensVaccinePlanNoticeSummary(title: string): string {
  return formatResultSummary(title, {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
  });
}