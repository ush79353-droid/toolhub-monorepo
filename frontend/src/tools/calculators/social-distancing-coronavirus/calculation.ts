/**
 * Social Distancing Calculator - Coronavirus — archival notice only.
 * No inputs, distancing controls, numeric model, or live risk output.
 */

import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
  type SocialDistancingCoronavirusResult,
} from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical COVID-19 social distancing tool retired after the acute pandemic period.';

const UI_FOOTNOTE =
  'No editable distancing controls, numeric model, or live risk output appear on this archival page.';

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: SocialDistancingCoronavirusResult | null | undefined,
  pageUrl?: string,
): string {
  const notice = result?.archiveNotice?.trim();
  if (!notice) return '';

  const title =
    toolTitle.trim() || 'Social Distancing Calculator - Coronavirus';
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
export function buildSocialDistancingNoticeSummary(title: string): string {
  return formatResultSummary(title, {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
    relatedSirHref: RELATED_SIR_HREF,
    relatedSirLabel: RELATED_SIR_LABEL,
  });
}