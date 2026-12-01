/**
 * Social Distancing Calculator - Coronavirus — archival notice only.
 * No inputs, distancing controls, numeric model, or live risk output.
 */

import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
} from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical COVID-19 social distancing tool retired after the acute pandemic period.';

export function buildSocialDistancingNoticeSummary(title: string): string {
  const toolTitle =
    title.trim() || 'Social Distancing Calculator - Coronavirus';
  return [
    `${toolTitle} | Omega Calculators`,
    ARCHIVE_NOTICE,
    `Related educational tool: ${RELATED_SIR_LABEL} (${RELATED_SIR_HREF}).`,
    'This page does not estimate distancing risk, contact rates, or transmission reduction.',
    SOURCE_NOTE,
  ].join('\n');
}
