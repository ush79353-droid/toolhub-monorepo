import { PLASTIC_FOOTPRINT_HREF } from './types';

/**
 * Pure helper for the shareable unavailable notice.
 * No COVID waste / PPE footprint math — Omni retired the live calculator.
 */
export function buildCovid19WasteNoticeSummary(title: string): string {
  const toolTitle = title.trim() || 'COVID-19 Waste Calculator';
  return [
    `${toolTitle} | Omega Calculators`,
    'This calculator is unavailable at this time.',
    'Pandemic PPE waste rates are time-sensitive and were retired with the Omni live tool — this page does not invent mask/glove emission factors.',
    `Alternatively, see the Plastic Footprint Calculator: ${PLASTIC_FOOTPRINT_HREF}`,
  ].join('\n');
}

export function getPlasticFootprintHref(): typeof PLASTIC_FOOTPRINT_HREF {
  return PLASTIC_FOOTPRINT_HREF;
}
