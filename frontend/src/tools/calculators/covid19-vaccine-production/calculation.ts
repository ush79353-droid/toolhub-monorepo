/**
 * COVID-19 Vaccine Production — archival notice only.
 * No production controls, live forecasts, or manufacturing workflow math.
 */

import { ARCHIVE_NOTICE, type Covid19VaccineProductionResult } from './types';

export const SOURCE_NOTE =
  'Archival educational page about early COVID-19 vaccine manufacturing and supply timelines. Live production calculations retired after the initial vaccination phase.';

const UI_CONTEXT_LINE =
  'Historical manufacturing article only — no production controls or live forecasts.';

export function formatResultSummary(
  title: string,
  result: Covid19VaccineProductionResult | null,
  pageUrl?: string,
): string {
  if (!result) return '';
  const toolTitle = title.trim() || 'COVID-19 Vaccine Production Calculator';
  const lines = [
    `${toolTitle} | Omega Calculators`,
    'Status: Archived calculator',
    `Notice: ${result.archiveNotice}`,
    `Context: ${UI_CONTEXT_LINE}`,
  ];
  const url = pageUrl?.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}

export function buildCovid19VaccineProductionNoticeSummary(title: string): string {
  return formatResultSummary(title, {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
  });
}