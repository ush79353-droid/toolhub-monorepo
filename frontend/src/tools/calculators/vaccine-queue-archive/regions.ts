export type VaccineQueueRegionId =
  | 'australia'
  | 'canada'
  | 'england'
  | 'ireland'
  | 'malaysia'
  | 'northern_ireland'
  | 'scotland'
  | 'south_africa'
  | 'netherlands'
  | 'philippines'
  | 'uk'
  | 'wales';

export interface VaccineQueueRegion {
  readonly id: VaccineQueueRegionId;
  readonly displayName: string;
  readonly componentKey: string;
  readonly slug: string;
  readonly officialAuthorityLabel: string;
  readonly officialAuthorityUrl: string;
  readonly headline: string;
  readonly tocPriorityLabel: string;
}

export const SIR_HREF =
  '/tools/infectious-disease-and-epidemic-calculator-sir-model';
export const SIR_LABEL =
  'Infectious Disease and Epidemic Calculator (SIR Model)';

/** Prefer BMI if present; fall back to healthy-weight wording without a broken link. */
export const BMI_HREF = '/tools/bmi-calculator-body-mass-index';
export const BMI_LABEL = 'BMI Calculator – Body Mass Index';

export const VACCINE_QUEUE_REGIONS: readonly VaccineQueueRegion[] = [
  {
    id: 'australia',
    displayName: 'Australia',
    componentKey: 'VaccineQueueAustraliaCalculator',
    slug: 'vaccine-queue-calculator-for-australia',
    officialAuthorityLabel: 'Australian Department of Health',
    officialAuthorityUrl: 'https://www.health.gov.au/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'canada',
    displayName: 'Canada',
    componentKey: 'VaccineQueueCanadaCalculator',
    slug: 'vaccine-queue-calculator-for-canada',
    officialAuthorityLabel: 'Health Canada / PHAC',
    officialAuthorityUrl: 'https://www.canada.ca/en/public-health.html',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'england',
    displayName: 'England',
    componentKey: 'VaccineQueueEnglandCalculator',
    slug: 'vaccine-queue-calculator-for-england',
    officialAuthorityLabel: 'NHS England',
    officialAuthorityUrl: 'https://www.england.nhs.uk/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'ireland',
    displayName: 'Ireland',
    componentKey: 'VaccineQueueIrelandCalculator',
    slug: 'vaccine-queue-calculator-for-ireland',
    officialAuthorityLabel: 'HSE Ireland',
    officialAuthorityUrl: 'https://www.hse.ie/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'malaysia',
    displayName: 'Malaysia',
    componentKey: 'VaccineQueueMalaysiaCalculator',
    slug: 'vaccine-queue-calculator-for-malaysia',
    officialAuthorityLabel: 'Ministry of Health Malaysia',
    officialAuthorityUrl: 'https://www.moh.gov.my/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'northern_ireland',
    displayName: 'Northern Ireland',
    componentKey: 'VaccineQueueNorthernIrelandCalculator',
    slug: 'vaccine-queue-calculator-for-northern-ireland',
    officialAuthorityLabel: 'HSC Northern Ireland',
    officialAuthorityUrl: 'https://www.hscni.net/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'scotland',
    displayName: 'Scotland',
    componentKey: 'VaccineQueueScotlandCalculator',
    slug: 'vaccine-queue-calculator-for-scotland',
    officialAuthorityLabel: 'NHS Scotland / Public Health Scotland',
    officialAuthorityUrl: 'https://www.nhs.scot/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'south_africa',
    displayName: 'South Africa',
    componentKey: 'VaccineQueueSouthAfricaCalculator',
    slug: 'vaccine-queue-calculator-for-south-africa',
    officialAuthorityLabel: 'South African Department of Health',
    officialAuthorityUrl: 'https://www.health.gov.za/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'netherlands',
    displayName: 'the Netherlands',
    componentKey: 'VaccineQueueNetherlandsCalculator',
    slug: 'vaccine-queue-calculator-for-the-netherlands',
    officialAuthorityLabel: 'RIVM / Government of the Netherlands',
    officialAuthorityUrl: 'https://www.rivm.nl/en',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'philippines',
    displayName: 'the Philippines',
    componentKey: 'VaccineQueuePhilippinesCalculator',
    slug: 'vaccine-queue-calculator-for-the-philippines',
    officialAuthorityLabel: 'Department of Health Philippines',
    officialAuthorityUrl: 'https://doh.gov.ph/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'uk',
    displayName: 'the UK',
    componentKey: 'VaccineQueueUkCalculator',
    slug: 'vaccine-queue-calculator-for-the-uk',
    officialAuthorityLabel: 'UK Health Security Agency / NHS',
    officialAuthorityUrl: 'https://www.gov.uk/government/organisations/uk-health-security-agency',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
  {
    id: 'wales',
    displayName: 'Wales',
    componentKey: 'VaccineQueueWalesCalculator',
    slug: 'vaccine-queue-calculator-for-wales',
    officialAuthorityLabel: 'NHS Wales',
    officialAuthorityUrl: 'https://www.nhs.wales/',
    headline: 'No more vaccine queues—the COVID-19 vaccination program has ended!',
    tocPriorityLabel: 'Who gets the vaccine first? – The priority list',
  },
] as const;

export function regionById(id: VaccineQueueRegionId): VaccineQueueRegion {
  const row = VACCINE_QUEUE_REGIONS.find((r) => r.id === id);
  if (!row) throw new Error(`Unknown vaccine-queue region: ${id}`);
  return row;
}

export function regionBySlug(slug: string): VaccineQueueRegion | undefined {
  return VACCINE_QUEUE_REGIONS.find((r) => r.slug === slug);
}
