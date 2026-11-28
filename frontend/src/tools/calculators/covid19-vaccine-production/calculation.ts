/**
 * COVID-19 Vaccine Production — archival notice only.
 * No production controls, live forecasts, or manufacturing workflow math.
 */

import { ARCHIVE_NOTICE } from './types';

export const SOURCE_NOTE =
  'Archival educational page about early COVID-19 vaccine manufacturing and supply timelines. Live production calculations retired after the initial vaccination phase.';

export function buildCovid19VaccineProductionNoticeSummary(title: string): string {
  const toolTitle = title.trim() || 'COVID-19 Vaccine Production Calculator';
  return [
    `${toolTitle} | Omega Calculators`,
    ARCHIVE_NOTICE,
    'Historical article context: early pandemic vaccine production and supply timelines for the initial vaccination phase.',
    'This page does not forecast doses manufactured, factory throughput, or remaining supply gaps.',
    SOURCE_NOTE,
  ].join('\n');
}
