/**
 * Annual radiation dose estimate (educational sum of typical contribution
 * factors in mrem/year).
 *
 * Baseline natural defaults (Omni Radiation Dose Calculator / prompt):
 *   internal 240 + cosmic sea-level 26 + terrestrial 21 = 287 mrem/year
 *
 * Conversion: 100 mrem = 1 mSv.
 * US average comparison: 361 mrem/year (Omni article).
 *
 * Everyday / travel / medical contribution factors follow the Omni radiation
 * dose article tables (accessed via public page) and common EPA-style
 * consumer examples:
 *   cigarettes: 14 mrem/year per cigarette/day (20/day → 280 mrem/year smoker note)
 *   nuclear plant proximity: 1 mrem/year (illustrative consumer factor)
 *   coal plant proximity: 0.3 mrem/year
 *   stone/brick/concrete house: 7 mrem/year
 *   smoke detector: 0.008 mrem/year
 *   porcelain dental work: 0.07 mrem/year
 *   air travel: 1 mrem per 1000 miles (1609.344 km)
 *   airport screening: 0.01 mrem per passage (count=1 when toggled for year)
 *   luggage X-ray: 0.02 mrem when toggled
 *   dental X-ray: 40 mrem each (Omni medical table "X-ray")
 *   chest X-ray: 10 mrem each (illustrative; dental uses 40)
 *   other X-ray: 40 mrem
 *   CT abdomen/pelvis: 1000 mrem
 *   CT chest: 800 mrem
 *   CT head: 200 mrem
 *   mammogram: 40 mrem
 *   thyroid radioiodine ablation: 14000 mrem (illustrative therapeutic scale;
 *     Omni links Al-Shakhrah 2020 — educational order-of-magnitude only)
 *
 * Not individual cancer risk, diagnosis, or dosimetry for a specific scan.
 */

import type {
  CategoryTotals,
  RadiationDoseInput,
  RadiationDoseResult,
  XrayKind,
} from './types';

export const MREM_PER_MSV = 100;
export const US_AVERAGE_MREM = 361;

export const SOURCE_NOTE =
  'Annual total sums educational contribution factors in mrem/year. Natural defaults (240+26+21=287) and many everyday/medical factors follow the Omni Radiation Dose Calculator article; 100 mrem = 1 mSv; US average comparison 361 mrem/year.';

export const DISCLAIMER =
  'Educational estimate of typical contribution factors — not a personal dosimeter reading, cancer-risk prediction, or medical advice. Actual doses vary by geography, device, protocol, and behavior.';

export const EVERYDAY = {
  mremPerCigarettePerDay: 14,
  nearNuclear: 1,
  nearCoal: 0.3,
  stoneHouse: 7,
  smokeDetector: 0.008,
  porcelainDental: 0.07,
} as const;

export const TRAVEL = {
  mremPerThousandMiles: 1,
  metersPerMile: 1609.344,
  airportScreening: 0.01,
  luggageXray: 0.02,
} as const;

export const MEDICAL = {
  xray: { dental: 40, chest: 10, other: 40 } as Record<XrayKind, number>,
  ctAbdomen: 1000,
  ctChest: 800,
  ctHead: 200,
  mammogram: 40,
  thyroidIodine: 14_000,
} as const;

export function mremToMsv(mrem: number): number {
  return mrem / MREM_PER_MSV;
}

export function formatDose(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

function n(raw: string): number {
  const v = Number(String(raw).trim().replace(/,/g, ''));
  return Number.isFinite(v) ? v : NaN;
}

export function calculateRadiationDose(
  input: RadiationDoseInput,
): RadiationDoseResult | null {
  const internal = n(input.internalMrem);
  const cosmic = n(input.cosmicMrem);
  const terrestrial = n(input.terrestrialMrem);
  const cigs = n(input.cigarettesPerDay);
  const worker = n(input.workerMrem);
  const travelDist = n(input.travelDistance);
  const xrays = n(input.xrayCount);
  const ctAbd = n(input.ctAbdomenCount);
  const ctChest = n(input.ctChestCount);
  const ctHead = n(input.ctHeadCount);
  const mammo = n(input.mammogramCount);

  if (
    [internal, cosmic, terrestrial, cigs, worker, travelDist, xrays, ctAbd, ctChest, ctHead, mammo].some(
      (v) => !Number.isFinite(v) || v < 0,
    )
  ) {
    return null;
  }

  const natural = internal + cosmic + terrestrial;

  const everyday =
    cigs * EVERYDAY.mremPerCigarettePerDay +
    worker +
    (input.nearNuclear ? EVERYDAY.nearNuclear : 0) +
    (input.nearCoal ? EVERYDAY.nearCoal : 0) +
    (input.stoneHouse ? EVERYDAY.stoneHouse : 0) +
    (input.smokeDetector ? EVERYDAY.smokeDetector : 0) +
    (input.porcelainDental ? EVERYDAY.porcelainDental : 0);

  const miles =
    input.travelUnit === 'mi'
      ? travelDist
      : travelDist / (TRAVEL.metersPerMile / 1000); // km → miles
  const travel =
    (miles / 1000) * TRAVEL.mremPerThousandMiles +
    (input.airportScreening ? TRAVEL.airportScreening : 0) +
    (input.luggageXray ? TRAVEL.luggageXray : 0);

  const medical =
    xrays * MEDICAL.xray[input.xrayKind] +
    ctAbd * MEDICAL.ctAbdomen +
    ctChest * MEDICAL.ctChest +
    ctHead * MEDICAL.ctHead +
    mammo * MEDICAL.mammogram +
    (input.thyroidIodine ? MEDICAL.thyroidIodine : 0);

  const categories: CategoryTotals = {
    natural,
    everyday,
    travel,
    medical,
  };
  const totalMrem = natural + everyday + travel + medical;
  const total = totalMrem || 1;
  const percents: CategoryTotals = {
    natural: (natural / total) * 100,
    everyday: (everyday / total) * 100,
    travel: (travel / total) * 100,
    medical: (medical / total) * 100,
  };

  const vsUsAverage =
    totalMrem < US_AVERAGE_MREM - 0.05
      ? 'lower'
      : totalMrem > US_AVERAGE_MREM + 0.05
        ? 'higher'
        : 'equal';

  const comparisonSentence =
    vsUsAverage === 'lower'
      ? 'Your estimated annual dose is lower than that of an average US citizen (361 mrem/year).'
      : vsUsAverage === 'higher'
        ? 'Your estimated annual dose is higher than that of an average US citizen (361 mrem/year).'
        : 'Your estimated annual dose is about equal to the average US citizen (361 mrem/year).';

  return {
    totalMrem,
    totalMsv: mremToMsv(totalMrem),
    formattedTotalMrem: formatDose(totalMrem, 3),
    formattedTotalMsv: formatDose(mremToMsv(totalMrem), 4),
    categories,
    percents,
    usAverageMrem: US_AVERAGE_MREM,
    vsUsAverage,
    comparisonSentence,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
