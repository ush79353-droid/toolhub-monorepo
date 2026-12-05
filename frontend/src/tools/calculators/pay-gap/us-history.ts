/**
 * US female-to-male earnings ratio → unadjusted gap % for full-time, year-round
 * workers. Ratios from IWPR compilations of Census Table A-7 / Income in the
 * United States (P60 series). Gap = 100 − ratio.
 *
 * Source: IWPR National Wage Gap Fact Sheet 2024 (Census Historical Income
 * Tables); Census P60-282 (2023).
 */

export interface UsHistoricalGapPoint {
  year: number;
  /** Female-to-male median earnings ratio (%). */
  femaleToMaleRatio: number;
  /** Unadjusted gap as % of men’s median: 100 − ratio. */
  gapPercent: number;
}

export const US_HISTORY_SOURCE =
  'U.S. Census Bureau (via IWPR Fact Sheet 2024 / P60-282): full-time, year-round workers';

export const US_HISTORY_SOURCE_URL =
  'https://www.census.gov/library/publications/2024/demo/p60-282.html';

/** Sparse verified series for charting (not every Census year). */
export const US_HISTORICAL_PAY_GAP: readonly UsHistoricalGapPoint[] = [
  { year: 1960, femaleToMaleRatio: 60.7, gapPercent: 39.3 },
  { year: 1970, femaleToMaleRatio: 59.4, gapPercent: 40.6 },
  { year: 1980, femaleToMaleRatio: 60.2, gapPercent: 39.8 },
  { year: 1990, femaleToMaleRatio: 71.6, gapPercent: 28.4 },
  { year: 2000, femaleToMaleRatio: 73.7, gapPercent: 26.3 },
  { year: 2010, femaleToMaleRatio: 76.9, gapPercent: 23.1 },
  { year: 2015, femaleToMaleRatio: 79.5, gapPercent: 20.5 },
  { year: 2019, femaleToMaleRatio: 82.3, gapPercent: 17.7 },
  { year: 2020, femaleToMaleRatio: 83.1, gapPercent: 16.9 },
  { year: 2021, femaleToMaleRatio: 83.7, gapPercent: 16.3 },
  { year: 2022, femaleToMaleRatio: 84.0, gapPercent: 16.0 },
  { year: 2023, femaleToMaleRatio: 82.7, gapPercent: 17.3 },
];

/** Census 2023 FTYR median earnings (2023 dollars) for illustration bars. */
export const US_2023_MEDIAN_EARNINGS = {
  year: 2023,
  men: 66790,
  women: 55240,
  currency: 'USD',
  source: US_HISTORY_SOURCE,
  sourceUrl: US_HISTORY_SOURCE_URL,
} as const;
