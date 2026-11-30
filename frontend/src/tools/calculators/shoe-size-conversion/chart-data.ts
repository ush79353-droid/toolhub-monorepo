/**
 * Omega shoe size charts (v1) — Mondopoint-style foot length with commonly
 * published US/UK/EU/JP retail equivalences.
 *
 * Conventions:
 * - Foot length mm is the canonical anchor (measured heel → longest toe).
 * - JP/CM ≈ foot length in cm (Mondopoint-style label).
 * - US women ≈ US men + 1.5 on this chart.
 * - UK / AU men share the UK column; AU women often track US women (labeled separately in UI).
 * - Children's US sizes are US kids/youth numbering (not adult).
 *
 * Brands, lasts, and width grades vary — treat size labels as approximate.
 */

import type { AdultShoeEntry, ChildShoeEntry } from './types';

export const CHART_SOURCE =
  'Omega shoe chart v1 (2026-11): Mondopoint-style foot length with commonly published US/UK/EU/JP equivalences. Brands and lasts vary.';

export const CHART_VERSION = 'omega-shoe-v1-2026-11';

/** Adult half-size steps from US Men ~4–14. */
export const ADULT_SHOE_CHART: readonly AdultShoeEntry[] = [
  { footLengthMm: 220, usMen: 4, usWomen: 5.5, uk: 3.5, eu: 35, jpCm: 22 },
  { footLengthMm: 225, usMen: 4.5, usWomen: 6, uk: 4, eu: 36, jpCm: 22.5 },
  { footLengthMm: 230, usMen: 5, usWomen: 6.5, uk: 4.5, eu: 36.5, jpCm: 23 },
  { footLengthMm: 235, usMen: 5.5, usWomen: 7, uk: 5, eu: 37, jpCm: 23.5 },
  { footLengthMm: 240, usMen: 6, usWomen: 7.5, uk: 5.5, eu: 38, jpCm: 24 },
  { footLengthMm: 245, usMen: 6.5, usWomen: 8, uk: 6, eu: 38.5, jpCm: 24.5 },
  { footLengthMm: 250, usMen: 7, usWomen: 8.5, uk: 6.5, eu: 39, jpCm: 25 },
  { footLengthMm: 255, usMen: 7.5, usWomen: 9, uk: 7, eu: 40, jpCm: 25.5 },
  { footLengthMm: 260, usMen: 8, usWomen: 9.5, uk: 7.5, eu: 40.5, jpCm: 26 },
  { footLengthMm: 265, usMen: 8.5, usWomen: 10, uk: 8, eu: 41, jpCm: 26.5 },
  { footLengthMm: 270, usMen: 9, usWomen: 10.5, uk: 8.5, eu: 42, jpCm: 27 },
  { footLengthMm: 275, usMen: 9.5, usWomen: 11, uk: 9, eu: 42.5, jpCm: 27.5 },
  { footLengthMm: 280, usMen: 10, usWomen: 11.5, uk: 9.5, eu: 43, jpCm: 28 },
  { footLengthMm: 285, usMen: 10.5, usWomen: 12, uk: 10, eu: 44, jpCm: 28.5 },
  { footLengthMm: 290, usMen: 11, usWomen: 12.5, uk: 10.5, eu: 44.5, jpCm: 29 },
  { footLengthMm: 295, usMen: 11.5, usWomen: 13, uk: 11, eu: 45, jpCm: 29.5 },
  { footLengthMm: 300, usMen: 12, usWomen: 13.5, uk: 11.5, eu: 46, jpCm: 30 },
  { footLengthMm: 305, usMen: 12.5, usWomen: 14, uk: 12, eu: 46.5, jpCm: 30.5 },
  { footLengthMm: 310, usMen: 13, usWomen: 14.5, uk: 12.5, eu: 47, jpCm: 31 },
  { footLengthMm: 315, usMen: 13.5, usWomen: 15, uk: 13, eu: 48, jpCm: 31.5 },
  { footLengthMm: 320, usMen: 14, usWomen: 15.5, uk: 13.5, eu: 48.5, jpCm: 32 },
];

/**
 * Children's chart — US kids/youth numbering with UK/EU child labels.
 * Bands are approximate age groups for labeling only.
 */
export const CHILD_SHOE_CHART: readonly ChildShoeEntry[] = [
  { footLengthMm: 95, band: 'infant', usChild: 1, ukChild: 0.5, euChild: 16 },
  { footLengthMm: 105, band: 'infant', usChild: 2, ukChild: 1.5, euChild: 17.5 },
  { footLengthMm: 115, band: 'infant', usChild: 3, ukChild: 2.5, euChild: 19 },
  { footLengthMm: 120, band: 'toddler', usChild: 4, ukChild: 3.5, euChild: 20 },
  { footLengthMm: 130, band: 'toddler', usChild: 5, ukChild: 4.5, euChild: 21.5 },
  { footLengthMm: 140, band: 'toddler', usChild: 6, ukChild: 5.5, euChild: 23 },
  { footLengthMm: 145, band: 'toddler', usChild: 7, ukChild: 6.5, euChild: 24 },
  { footLengthMm: 155, band: 'little-kid', usChild: 8, ukChild: 7.5, euChild: 25 },
  { footLengthMm: 160, band: 'little-kid', usChild: 9, ukChild: 8.5, euChild: 26 },
  { footLengthMm: 170, band: 'little-kid', usChild: 10, ukChild: 9.5, euChild: 27.5 },
  { footLengthMm: 175, band: 'little-kid', usChild: 11, ukChild: 10.5, euChild: 28.5 },
  { footLengthMm: 185, band: 'little-kid', usChild: 12, ukChild: 11.5, euChild: 30 },
  { footLengthMm: 190, band: 'little-kid', usChild: 13, ukChild: 12.5, euChild: 31 },
  { footLengthMm: 200, band: 'big-kid', usChild: 1, ukChild: 13.5, euChild: 32 },
  { footLengthMm: 205, band: 'big-kid', usChild: 2, ukChild: 1.5, euChild: 33 },
  { footLengthMm: 215, band: 'big-kid', usChild: 3, ukChild: 2.5, euChild: 34.5 },
  { footLengthMm: 220, band: 'big-kid', usChild: 4, ukChild: 3.5, euChild: 35.5 },
  { footLengthMm: 230, band: 'big-kid', usChild: 5, ukChild: 4.5, euChild: 37 },
  { footLengthMm: 235, band: 'big-kid', usChild: 6, ukChild: 5.5, euChild: 38 },
  { footLengthMm: 245, band: 'big-kid', usChild: 7, ukChild: 6.5, euChild: 39 },
];

export function getAdultShoeChart(): readonly AdultShoeEntry[] {
  return ADULT_SHOE_CHART;
}

export function getChildShoeChart(): readonly ChildShoeEntry[] {
  return CHILD_SHOE_CHART;
}

export const BAND_LABELS: Record<ChildShoeEntry['band'], string> = {
  infant: 'Infant',
  toddler: 'Toddler',
  'little-kid': 'Little kid',
  'big-kid': 'Big kid / Youth',
};
