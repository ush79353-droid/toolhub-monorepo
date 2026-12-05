import {
  MODE_OPTIONS,
  denominatorLabel,
  type AverageErResult,
  type EngagementMode,
  type SingleErResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function calculateERByReach(
  engagements: number,
  reach: number
): number {
  return calculateEngagementRate(engagements, reach);
}

export function calculateERByImpressions(
  engagements: number,
  impressions: number
): number {
  return calculateEngagementRate(engagements, impressions);
}

export function calculateERByFollowers(
  engagements: number,
  followers: number
): number {
  return calculateEngagementRate(engagements, followers);
}

export function calculateERByViews(
  engagements: number,
  views: number
): number {
  return calculateEngagementRate(engagements, views);
}

/** Core: (engagements / denominator) × 100. No 100% cap. */
export function calculateEngagementRate(
  engagements: number,
  denominator: number
): number {
  if (!Number.isFinite(engagements) || !Number.isFinite(denominator)) {
    throw new Error('Invalid numbers');
  }
  if (engagements < 0) throw new Error('Engagements cannot be negative');
  if (!(denominator > 0)) throw new Error('Denominator must be > 0');
  return (engagements / denominator) * 100;
}

export function calculateAverageER(rates: readonly number[]): number {
  if (rates.length < 1) throw new Error('Need at least one rate');
  for (const r of rates) {
    if (!Number.isFinite(r) || r < 0) throw new Error('Invalid rate');
  }
  return rates.reduce((a, b) => a + b, 0) / rates.length;
}

export function calculateWeightedER(
  totalEngagements: number,
  totalReach: number
): number {
  return calculateEngagementRate(totalEngagements, totalReach);
}

export function formatEngagementPercentage(rate: number): string {
  if (!Number.isFinite(rate)) return '—';
  const rounded = Math.round(rate * 100) / 100;
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

function modeLabel(mode: EngagementMode): string {
  return MODE_OPTIONS.find((o) => o.value === mode)?.label ?? mode;
}

export function calculateSingleER(
  mode: Exclude<EngagementMode, 'average'>,
  engagements: number,
  denominator: number
): SingleErResult {
  let rate: number;
  switch (mode) {
    case 'reach':
      rate = calculateERByReach(engagements, denominator);
      break;
    case 'impressions':
      rate = calculateERByImpressions(engagements, denominator);
      break;
    case 'followers':
      rate = calculateERByFollowers(engagements, denominator);
      break;
    case 'views':
      rate = calculateERByViews(engagements, denominator);
      break;
  }
  const denLabel = denominatorLabel(mode);
  const formula = `(${engagements} ÷ ${denominator}) × 100`;
  return {
    kind: 'single',
    mode,
    modeLabel: modeLabel(mode),
    engagements,
    denominator,
    denominatorLabel: denLabel,
    ratePercent: rate,
    formula: `ER = (Engagements ÷ ${denLabel}) × 100`,
    breakdown: `${formula} = ${formatEngagementPercentage(rate)}`,
  };
}

export function calculateMultiPostER(
  posts: readonly { engagements: number; reach: number }[]
): AverageErResult {
  if (posts.length < 1) throw new Error('Need posts');
  let totalEngagements = 0;
  let totalReach = 0;
  const postRates: number[] = [];
  for (const p of posts) {
    totalEngagements += p.engagements;
    totalReach += p.reach;
    postRates.push(calculateERByReach(p.engagements, p.reach));
  }
  const averageRatePercent = calculateAverageER(postRates);
  const weightedRatePercent = calculateWeightedER(
    totalEngagements,
    totalReach
  );
  return {
    kind: 'average',
    mode: 'average',
    modeLabel: modeLabel('average'),
    postCount: posts.length,
    totalEngagements,
    totalReach,
    averageRatePercent,
    weightedRatePercent,
    postRates,
    formula:
      'Average ER = Σ(post ER) ÷ posts · Weighted ER = (Σ engagements ÷ Σ reach) × 100',
    breakdown: `Arithmetic average ${formatEngagementPercentage(averageRatePercent)}; weighted ${formatEngagementPercentage(weightedRatePercent)}`,
  };
}

export function formatResultSummary(
  result: SingleErResult | AverageErResult,
  pageUrl: string
): string {
  if (result.kind === 'single') {
    return [
      'Engagement Rate Calculator',
      `Method: ${result.modeLabel}`,
      `Engagements: ${result.engagements}`,
      `${result.denominatorLabel}: ${result.denominator}`,
      `Engagement rate: ${formatEngagementPercentage(result.ratePercent)}`,
      result.breakdown,
      MODEL_NOTE,
      DISCLAIMER,
      pageUrl,
    ].join('\n');
  }
  return [
    'Engagement Rate Calculator',
    `Method: ${result.modeLabel}`,
    `Posts: ${result.postCount}`,
    `Total engagements: ${result.totalEngagements}`,
    `Total reach: ${result.totalReach}`,
    `Average ER: ${formatEngagementPercentage(result.averageRatePercent)}`,
    `Weighted ER: ${formatEngagementPercentage(result.weightedRatePercent)}`,
    result.breakdown,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
