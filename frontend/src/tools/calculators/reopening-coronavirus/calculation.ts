/**
 * Reopening Calculator – Coronavirus — archival notice only.
 * No inputs, outputs, projection engine, or reopening recommendation.
 */

import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
  type ReopeningCoronavirusResult,
} from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical COVID-19 reopening / lockdown scenario tool retired after widespread reopening.';

const UI_FOOTNOTE =
  'No inputs, projection outputs, or reopening recommendations on this archival page.';

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: ReopeningCoronavirusResult | null | undefined,
  pageUrl?: string,
): string {
  const notice = result?.archiveNotice?.trim();
  if (!notice) return '';

  const title = toolTitle.trim() || 'Reopening Calculator – Coronavirus';
  const relatedLabel = result?.relatedSirLabel?.trim() || RELATED_SIR_LABEL;
  const relatedHref = result?.relatedSirHref?.trim() || RELATED_SIR_HREF;

  const lines = [
    `${title} | Omega Calculators`,
    'Inputs: None (archival — historical status only)',
    'Status: Archived calculator',
    `Notice: ${notice}`,
    `Related tool: ${relatedLabel} (${relatedHref})`,
    `Outputs: None — ${UI_FOOTNOTE}`,
    SOURCE_NOTE,
  ];
  const url = pageUrl?.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}

/** @deprecated Prefer formatResultSummary — kept for tests and validation wiring. */
export function buildReopeningCoronavirusNoticeSummary(title: string): string {
  return formatResultSummary(title, {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
    relatedSirHref: RELATED_SIR_HREF,
    relatedSirLabel: RELATED_SIR_LABEL,
  });
}