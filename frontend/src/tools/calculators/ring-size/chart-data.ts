/**
 * Ring size reference chart — ISO 8653–style inner circumference with
 * commonly published US/UK/AU, EU, FR, DE, JP, CH retail equivalences.
 *
 * Convention (documented Omega chart, not a claim of universal jeweler agreement):
 * - Physical: inside diameter mm; circumference = π × diameter
 * - EU/ISO & French: nominal inner circumference rounded to nearest mm
 * - German: nominal diameter in mm (one decimal)
 * - Swiss: circMm − 40 (common CH retail offset)
 * - UK/AU: letter sizes (incl. half sizes) from published equivalence tables
 * - Japan: numeric sizes from published equivalence tables
 *
 * Retail charts and brands vary — treat equivalents as approximate.
 */

export const CHART_SOURCE =
  'Omega ring chart v1 (2026-11): ISO 8653–style inner circumference with commonly published US/UK/EU/FR/DE/JP/CH equivalences. Jewelers and brands may differ.';

export const CHART_VERSION = 'omega-ring-v1-2026-11';

export interface RingSizeEntry {
  /** Inside diameter in mm (chart anchor). */
  insideDiameterMm: number;
  usCanada: string;
  ukAustralia: string;
  europeanISO: string;
  french: string;
  german: string;
  japanese: string;
  swiss: string;
}

function circMm(diameterMm: number): number {
  return Math.PI * diameterMm;
}

function euCircLabel(diameterMm: number): string {
  return String(Math.round(circMm(diameterMm)));
}

function germanDia(diameterMm: number): string {
  return (Math.round(diameterMm * 2) / 2).toFixed(1);
}

function swissFromDia(diameterMm: number): string {
  return String(Math.round(circMm(diameterMm) - 40));
}

/**
 * Anchored US quarter-size diameters (mm) with UK/JP labels from common
 * jewelry conversion charts aligned to those diameters.
 */
const US_ROWS: readonly {
  us: string;
  dia: number;
  uk: string;
  jp: string;
}[] = [
  { us: '3', dia: 14.05, uk: 'F', jp: '4' },
  { us: '3.25', dia: 14.25, uk: 'F½', jp: '5' },
  { us: '3.5', dia: 14.45, uk: 'G', jp: '5' },
  { us: '3.75', dia: 14.65, uk: 'G½', jp: '6' },
  { us: '4', dia: 14.86, uk: 'H', jp: '7' },
  { us: '4.25', dia: 15.06, uk: 'H½', jp: '7' },
  { us: '4.5', dia: 15.27, uk: 'I', jp: '8' },
  { us: '4.75', dia: 15.47, uk: 'J', jp: '8' },
  { us: '5', dia: 15.7, uk: 'J½', jp: '9' },
  { us: '5.25', dia: 15.9, uk: 'K', jp: '10' },
  { us: '5.5', dia: 16.1, uk: 'K½', jp: '10' },
  { us: '5.75', dia: 16.3, uk: 'L', jp: '11' },
  { us: '6', dia: 16.51, uk: 'L½', jp: '12' },
  { us: '6.25', dia: 16.71, uk: 'M', jp: '12' },
  { us: '6.5', dia: 16.92, uk: 'M½', jp: '13' },
  { us: '6.75', dia: 17.12, uk: 'N', jp: '13' },
  { us: '7', dia: 17.35, uk: 'N½', jp: '14' },
  { us: '7.25', dia: 17.55, uk: 'O', jp: '15' },
  { us: '7.5', dia: 17.75, uk: 'O½', jp: '15' },
  { us: '7.75', dia: 17.95, uk: 'P', jp: '16' },
  { us: '8', dia: 18.19, uk: 'P½', jp: '16' },
  { us: '8.25', dia: 18.39, uk: 'Q', jp: '17' },
  { us: '8.5', dia: 18.53, uk: 'Q½', jp: '17' },
  { us: '8.75', dia: 18.73, uk: 'R', jp: '18' },
  { us: '9', dia: 18.89, uk: 'R½', jp: '18' },
  { us: '9.25', dia: 19.1, uk: 'S', jp: '19' },
  { us: '9.5', dia: 19.31, uk: 'S½', jp: '19' },
  { us: '9.75', dia: 19.51, uk: 'T', jp: '20' },
  { us: '10', dia: 19.84, uk: 'T½', jp: '20' },
  { us: '10.25', dia: 20.04, uk: 'U', jp: '21' },
  { us: '10.5', dia: 20.2, uk: 'U½', jp: '22' },
  { us: '10.75', dia: 20.4, uk: 'V', jp: '22' },
  { us: '11', dia: 20.68, uk: 'V½', jp: '23' },
  { us: '11.25', dia: 20.88, uk: 'W', jp: '23' },
  { us: '11.5', dia: 21.08, uk: 'W½', jp: '24' },
  { us: '11.75', dia: 21.24, uk: 'X', jp: '24' },
  { us: '12', dia: 21.49, uk: 'X½', jp: '25' },
  { us: '12.25', dia: 21.69, uk: 'Y', jp: '26' },
  { us: '12.5', dia: 21.89, uk: 'Z', jp: '26' },
  { us: '12.75', dia: 22.1, uk: 'Z½', jp: '27' },
  { us: '13', dia: 22.33, uk: 'Z+1', jp: '27' },
];

export const RING_SIZE_CHART: readonly RingSizeEntry[] = US_ROWS.map((r) => {
  const eu = euCircLabel(r.dia);
  return {
    insideDiameterMm: r.dia,
    usCanada: r.us,
    ukAustralia: r.uk,
    europeanISO: eu,
    french: eu,
    german: germanDia(r.dia),
    japanese: r.jp,
    swiss: swissFromDia(r.dia),
  };
});

export function entryCircumferenceMm(entry: RingSizeEntry): number {
  return Math.PI * entry.insideDiameterMm;
}
