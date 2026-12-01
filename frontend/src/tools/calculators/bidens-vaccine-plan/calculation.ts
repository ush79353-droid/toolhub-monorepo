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

import { ARCHIVE_NOTICE } from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical White House COVID-19 vaccination goals (2021). Calculations retired after initial manufacturing phase.';

export function buildBidensVaccinePlanNoticeSummary(title: string): string {
  const toolTitle = title.trim() || "Biden's Vaccine Plan Calculator";
  return [
    `${toolTitle} | Omega Calculators`,
    ARCHIVE_NOTICE,
    'Historical context: U.S. adult first-dose coverage goals around Independence Day 2021 (commonly cited ≈70% of adults with ≥1 dose), following the early manufacturing ramp including the “100 million shots in 100 days” framing.',
    'This page does not estimate vaccination progress, coverage percentages, or remaining doses.',
    SOURCE_NOTE,
  ].join('\n');
}
