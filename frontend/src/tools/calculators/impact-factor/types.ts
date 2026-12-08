/**
 * Impact Factor Calculator — two-year journal IF estimate.
 */

export const DISPLAY_DECIMALS = 3;

export const MODEL_NOTE =
  'IF = C / (P1 + P2), where C is citations in the calculation year to eligible items from the prior two years, and P1/P2 are eligible citable publications in those years. This is an educational estimate — official Journal Impact Factor uses Clarivate eligibility and data.';

export const DISCLAIMER =
  'Educational estimate only. Official Journal Impact Factors follow Clarivate’s methodology and eligible item definitions. Journal IF is not a measure of an individual article or researcher.';

export const GUIDANCE_NOTE =
  'Enter total qualifying citations and eligible citable publication counts for the previous year and two years before. The impact factor updates automatically.';

export const EMPTY_RESULT_MESSAGE =
  'Enter citations and eligible publication counts to calculate the impact factor.';

export const ZERO_DENOMINATOR_MESSAGE =
  'Please enter at least one eligible citable publication to calculate the impact factor.';

export const IMPACT_FACTOR_FORMULA =
  'IF = Citations in calculation year to eligible items from previous two years ÷ Eligible citable items published in those two years';

export interface ImpactFactorInput {
  citations: string;
  previousYearPubs: string;
  twoYearsBeforePubs: string;
}

export interface ImpactFactorResult {
  citations: number;
  previousYearPubs: number;
  twoYearsBeforePubs: number;
  totalCitable: number;
  impactFactor: number;
  impactFactorDisplay: string;
  breakdownText: string;
  summaryText: string;
  explanation: string;
}

export interface ImpactFactorFieldErrors {
  form?: string;
  citations?: string;
  previousYearPubs?: string;
  twoYearsBeforePubs?: string;
}

export function createDefaultInput(): ImpactFactorInput {
  return {
    citations: '98',
    previousYearPubs: '36',
    twoYearsBeforePubs: '38',
  };
}

export function createEmptyInput(): ImpactFactorInput {
  return createDefaultInput();
}

export function createBlankInput(): ImpactFactorInput {
  return {
    citations: '',
    previousYearPubs: '',
    twoYearsBeforePubs: '',
  };
}
