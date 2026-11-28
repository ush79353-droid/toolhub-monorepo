/**
 * Reopening Calculator – Coronavirus — archival notice only.
 * No inputs, outputs, projection engine, or reopening recommendation.
 */

import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
} from './types';

export const SOURCE_NOTE =
  'Archival educational page. Historical COVID-19 reopening / lockdown scenario tool retired after widespread reopening.';

export function buildReopeningCoronavirusNoticeSummary(title: string): string {
  const toolTitle = title.trim() || 'Reopening Calculator – Coronavirus';
  return [
    `${toolTitle} | Omega Calculators`,
    ARCHIVE_NOTICE,
    `Related educational tool: ${RELATED_SIR_LABEL} (${RELATED_SIR_HREF}).`,
    'This page does not project cases, recommend reopening dates, or run lockdown scenarios.',
    SOURCE_NOTE,
  ].join('\n');
}
