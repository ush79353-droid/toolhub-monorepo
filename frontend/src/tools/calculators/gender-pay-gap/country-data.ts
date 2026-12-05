/**
 * OECD unadjusted gender wage gap (median full-time earnings):
 * (median male − median female) / median male × 100.
 *
 * Values are latest available years from OECD Gender wage gap compilations
 * (OECD Data Explorer / Employment Database), as published in public OECD-based
 * rankings. Years differ by country reporting lag. Not Eurostat hourly GPG.
 *
 * Primary indicator: https://www.oecd.org/en/data/indicators/gender-wage-gap.html
 */

export const GPG_DEFINITION =
  'OECD unadjusted gender wage gap: difference between median earnings of men and women relative to median earnings of men (full-time employees, gross).';

export const GPG_SOURCE_NAME = 'OECD Gender wage gap';
export const GPG_SOURCE_URL =
  'https://www.oecd.org/en/data/indicators/gender-wage-gap.html';

export interface CountryPayGapRow {
  id: string;
  name: string;
  /** ISO 4217 display currency (denomination only — no FX conversion). */
  currency: string;
  /** Gap % of men’s median; null when unavailable. */
  gapPercent: number | null;
  year: number | null;
  source: string;
  sourceUrl: string;
}

/** Coverage requested by product brief — OECD measure where published. */
export const COUNTRY_PAY_GAP_DATA: readonly CountryPayGapRow[] = [
  {
    id: 'AU',
    name: 'Australia',
    currency: 'AUD',
    gapPercent: 10.7,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'AT',
    name: 'Austria',
    currency: 'EUR',
    gapPercent: 11.1,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'BE',
    name: 'Belgium',
    currency: 'EUR',
    gapPercent: 0.9,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'CA',
    name: 'Canada',
    currency: 'CAD',
    gapPercent: 16.5,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'CL',
    name: 'Chile',
    currency: 'CLP',
    gapPercent: 10.4,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'DK',
    name: 'Denmark',
    currency: 'DKK',
    gapPercent: 3.3,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'FI',
    name: 'Finland',
    currency: 'EUR',
    gapPercent: 13.1,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'FR',
    name: 'France',
    currency: 'EUR',
    gapPercent: 7.0,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'DE',
    name: 'Germany',
    currency: 'EUR',
    gapPercent: 13.5,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'GR',
    name: 'Greece',
    currency: 'EUR',
    gapPercent: 8.5,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'HU',
    name: 'Hungary',
    currency: 'HUF',
    gapPercent: 12.6,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'IS',
    name: 'Iceland',
    currency: 'ISK',
    gapPercent: 10.8,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'IE',
    name: 'Ireland',
    currency: 'EUR',
    gapPercent: 9.3,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'IL',
    name: 'Israel',
    currency: 'ILS',
    gapPercent: 23.4,
    year: 2023,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'IT',
    name: 'Italy',
    currency: 'EUR',
    gapPercent: 7.0,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'JP',
    name: 'Japan',
    currency: 'JPY',
    gapPercent: 20.7,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'LV',
    name: 'Latvia',
    currency: 'EUR',
    gapPercent: 12.1,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'LT',
    name: 'Lithuania',
    currency: 'EUR',
    gapPercent: 6.3,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'LU',
    name: 'Luxembourg',
    currency: 'EUR',
    gapPercent: -8.4,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'MX',
    name: 'Mexico',
    currency: 'MXN',
    gapPercent: 15.0,
    year: 2023,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'NL',
    name: 'Netherlands',
    currency: 'EUR',
    gapPercent: 10.0,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'NZ',
    name: 'New Zealand',
    currency: 'NZD',
    gapPercent: 3.1,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'NO',
    name: 'Norway',
    currency: 'NOK',
    gapPercent: 4.7,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'PL',
    name: 'Poland',
    currency: 'PLN',
    gapPercent: 4.0,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'PT',
    name: 'Portugal',
    currency: 'EUR',
    gapPercent: 9.5,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'RO',
    name: 'Romania',
    currency: 'RON',
    gapPercent: 13.6,
    year: 2022,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'SK',
    name: 'Slovakia',
    currency: 'EUR',
    gapPercent: 12.5,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'SI',
    name: 'Slovenia',
    currency: 'EUR',
    gapPercent: 8.5,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'KR',
    name: 'South Korea',
    currency: 'KRW',
    gapPercent: 29.0,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'ES',
    name: 'Spain',
    currency: 'EUR',
    gapPercent: 4.4,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'SE',
    name: 'Sweden',
    currency: 'SEK',
    gapPercent: 7.5,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'CH',
    name: 'Switzerland',
    currency: 'CHF',
    gapPercent: 10.8,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'TR',
    name: 'Turkey',
    currency: 'TRY',
    gapPercent: 4.9,
    year: 2023,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'GB',
    name: 'United Kingdom',
    currency: 'GBP',
    gapPercent: 13.1,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
  {
    id: 'US',
    name: 'United States',
    currency: 'USD',
    gapPercent: 17.3,
    year: 2024,
    source: GPG_SOURCE_NAME,
    sourceUrl: GPG_SOURCE_URL,
  },
] as const;

export const DEFAULT_COUNTRY_ID = 'US';

export function getCountryPayGapData(
  id: string
): CountryPayGapRow | undefined {
  return COUNTRY_PAY_GAP_DATA.find((c) => c.id === id);
}

export function getCountryCurrency(id: string): string {
  return getCountryPayGapData(id)?.currency ?? 'USD';
}

export function getCountryReportingYear(id: string): number | null {
  return getCountryPayGapData(id)?.year ?? null;
}

export function compareCountryPayGaps(
  a: CountryPayGapRow,
  b: CountryPayGapRow
): number {
  const av = a.gapPercent;
  const bv = b.gapPercent;
  if (av == null && bv == null) return a.name.localeCompare(b.name);
  if (av == null) return 1;
  if (bv == null) return -1;
  return bv - av;
}
