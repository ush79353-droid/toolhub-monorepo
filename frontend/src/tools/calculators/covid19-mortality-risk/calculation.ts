/**
 * COVID-19 Mortality Risk — China CDC report explainer (as of 11 Feb 2020).
 *
 * CFR = deaths / confirmed cases × 100 within each published stratum.
 * Never multiply unrelated marginal percentages into an individualized forecast.
 *
 * Source: The Epidemiological Characteristics of an Outbreak of 2019 Novel
 * Coronavirus Diseases (COVID-19) — China, 2020. China CDC Weekly.
 * Confirmed cohort n=44,672; overall CFR 2.3% (1,023 / 44,672).
 * Comorbidity denominators use the reported comorbidity subset (n≈20,812).
 */

import type {
  ChartMode,
  CfrBar,
  Covid19MortalityRiskInput,
  Covid19MortalityRiskResult,
  Sex,
} from './types';

export const SOURCE_NOTE =
  'China CDC Weekly, 11 Feb 2020 confirmed cases (n=44,672). Marginal CFRs only — historical educational explainer, not a current individualized forecast.';

export const DISCLAIMER =
  'Historical China CDC cohort (early 2020). Marginal case-fatality proportions are not combined. Not medical advice and not current global risk.';

/** Age bands from Table 1 (confirmed cases / deaths / CFR%). */
export const AGE_CFR: {
  label: string;
  min: number;
  max: number;
  cases: number;
  deaths: number;
  cfrPercent: number;
}[] = [
  { label: '0–9', min: 0, max: 9, cases: 416, deaths: 0, cfrPercent: 0 },
  { label: '10–19', min: 10, max: 19, cases: 549, deaths: 1, cfrPercent: 0.2 },
  { label: '20–29', min: 20, max: 29, cases: 3619, deaths: 7, cfrPercent: 0.2 },
  { label: '30–39', min: 30, max: 39, cases: 7600, deaths: 18, cfrPercent: 0.2 },
  { label: '40–49', min: 40, max: 49, cases: 8571, deaths: 38, cfrPercent: 0.4 },
  { label: '50–59', min: 50, max: 59, cases: 10008, deaths: 130, cfrPercent: 1.3 },
  { label: '60–69', min: 60, max: 69, cases: 8583, deaths: 309, cfrPercent: 3.6 },
  { label: '70–79', min: 70, max: 79, cases: 3918, deaths: 312, cfrPercent: 8.0 },
  { label: '80+', min: 80, max: 200, cases: 1408, deaths: 208, cfrPercent: 14.8 },
];

export const SEX_CFR: Record<Sex, { cases: number; deaths: number; cfrPercent: number }> = {
  male: { cases: 22981, deaths: 653, cfrPercent: 2.8 },
  female: { cases: 21691, deaths: 370, cfrPercent: 1.7 },
};

export const COMORBIDITY_CFR: {
  key: keyof Pick<
    Covid19MortalityRiskInput,
    'cardiovascular' | 'diabetes' | 'respiratory' | 'hypertension' | 'malignancy'
  >;
  label: string;
  cases: number;
  deaths: number;
  cfrPercent: number;
}[] = [
  {
    key: 'cardiovascular',
    label: 'Cardiovascular disease',
    cases: 873,
    deaths: 92,
    cfrPercent: 10.5,
  },
  {
    key: 'diabetes',
    label: 'Diabetes',
    cases: 1102,
    deaths: 80,
    cfrPercent: 7.3,
  },
  {
    key: 'respiratory',
    label: 'Chronic respiratory disease',
    cases: 511,
    deaths: 32,
    cfrPercent: 6.3,
  },
  {
    key: 'hypertension',
    label: 'Hypertension',
    cases: 2683,
    deaths: 161,
    cfrPercent: 6.0,
  },
  {
    key: 'malignancy',
    label: 'Cancer (any)',
    cases: 107,
    deaths: 6,
    cfrPercent: 5.6,
  },
];

export const NONE_COMORBIDITY = {
  label: 'None reported',
  cases: 15536,
  deaths: 133,
  cfrPercent: 0.9,
};

export function ageBandFor(age: number) {
  return AGE_CFR.find((b) => age >= b.min && age <= b.max) ?? null;
}

export function calculateCovid19MortalityRisk(
  input: Covid19MortalityRiskInput,
): Covid19MortalityRiskResult {
  const age = Number(input.ageRaw);
  const hasAge = input.ageRaw.trim() !== '' && Number.isFinite(age) && age >= 0;
  const band = hasAge ? ageBandFor(age) : null;

  const notes: string[] = [];
  if (!hasAge || !band) {
    notes.push(
      'The greatest risk factor for a severe COVID-19 infection is age — please fill in your age.',
    );
  } else {
    notes.push(
      `In this China CDC cohort, the published marginal CFR for age band ${band.label} is ${band.cfrPercent}% (${band.deaths} / ${band.cases}).`,
    );
  }
  notes.push(
    "A female's published marginal CFR (1.7%) is almost two times lower than that for males (2.8%) in this cohort — separate strata, not a personal forecast.",
  );

  const comorbidityBars: CfrBar[] = COMORBIDITY_CFR.map((c) => ({
    label: c.label,
    cfrPercent: c.cfrPercent,
    cases: c.cases,
    deaths: c.deaths,
    highlight: input[c.key] === 'yes',
  }));
  comorbidityBars.push({
    label: NONE_COMORBIDITY.label,
    cfrPercent: NONE_COMORBIDITY.cfrPercent,
    cases: NONE_COMORBIDITY.cases,
    deaths: NONE_COMORBIDITY.deaths,
    highlight: COMORBIDITY_CFR.every((c) => input[c.key] === 'no'),
  });

  return {
    ageBandLabel: band?.label ?? null,
    ageCfrPercent: band?.cfrPercent ?? null,
    sexCfrPercent: SEX_CFR[input.sex].cfrPercent,
    comorbidityBars,
    chartBars: barsForMode(input.chartMode, input.sex, band?.label ?? null, input),
    notes,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function barsForMode(
  mode: ChartMode,
  sex: Sex,
  ageLabel: string | null,
  input: Covid19MortalityRiskInput,
): CfrBar[] {
  if (mode === 'age') {
    return AGE_CFR.map((b) => ({
      label: b.label,
      cfrPercent: b.cfrPercent,
      cases: b.cases,
      deaths: b.deaths,
      highlight: ageLabel === b.label,
    }));
  }
  if (mode === 'sex') {
    return (['female', 'male'] as const).map((s) => ({
      label: s === 'female' ? 'Female' : 'Male',
      cfrPercent: SEX_CFR[s].cfrPercent,
      cases: SEX_CFR[s].cases,
      deaths: SEX_CFR[s].deaths,
      highlight: sex === s,
    }));
  }
  return [
    ...COMORBIDITY_CFR.map((c) => ({
      label: c.label,
      cfrPercent: c.cfrPercent,
      cases: c.cases,
      deaths: c.deaths,
      highlight: input[c.key] === 'yes',
    })),
    {
      label: NONE_COMORBIDITY.label,
      cfrPercent: NONE_COMORBIDITY.cfrPercent,
      cases: NONE_COMORBIDITY.cases,
      deaths: NONE_COMORBIDITY.deaths,
      highlight: COMORBIDITY_CFR.every((c) => input[c.key] === 'no'),
    },
  ];
}
