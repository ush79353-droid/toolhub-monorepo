/**
 * Blink-free Photo Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  BLINK_DURATION_SEC,
  BLINKS_PER_MINUTE,
  DEFAULT_CONFIDENCE,
  DISCLAIMER,
  MODEL_NOTE,
  defaultOpenProbability,
  type BlinkFreeResult,
  type ChartPoint,
  type LightQuality,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function blinksPerSecond(light: LightQuality): number {
  return BLINKS_PER_MINUTE[light] / 60;
}

/** Individual eyes-open probability P = 1 − x·t. */
export function individualOpenProbability(light: LightQuality): number {
  return clean(defaultOpenProbability(light));
}

export function individualBlinkProbability(pOpen: number): number {
  return clean(1 - pOpen);
}

/** Group blink-free probability PS = P^N. */
export function groupSuccessProbability(pOpen: number, people: number): number {
  if (!(people >= 1) || !Number.isFinite(pOpen)) return NaN;
  if (pOpen < 0 || pOpen > 1) return NaN;
  if (pOpen === 0) return 0;
  if (pOpen === 1) return 1;
  return clean(pOpen ** people);
}

export function groupFailureProbability(ps: number): number {
  if (!Number.isFinite(ps)) return NaN;
  return clean(1 - ps);
}

/** P(at least one blink-free among T independent shots). */
export function atLeastOneSuccessProbability(pf: number, trials: number): number {
  if (!(trials >= 0) || !Number.isFinite(pf)) return NaN;
  if (pf < 0 || pf > 1) return NaN;
  if (trials === 0) return 0;
  if (pf === 0) return 1;
  if (pf === 1) return 0;
  return clean(1 - pf ** trials);
}

/**
 * Minimum whole photos so that 1 − PF^T ≥ confidence.
 * T = ceil( ln(1−C) / ln(PF) )
 */
export function photosForConfidence(
  ps: number,
  confidence: number = DEFAULT_CONFIDENCE,
): number {
  if (!Number.isFinite(ps) || !Number.isFinite(confidence)) return NaN;
  if (confidence <= 0) return 0;
  if (confidence >= 1) return NaN;
  if (ps >= confidence) return 1;
  if (ps <= 0) return NaN; // impossible to ever succeed
  if (ps >= 1) return 1;

  const pf = 1 - ps;
  if (!(pf > 0) || !(pf < 1)) return NaN;

  const numerator = Math.log(1 - confidence);
  const denominator = Math.log(pf);
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) return NaN;
  if (denominator === 0) return NaN;

  const t = numerator / denominator;
  if (!Number.isFinite(t) || t < 0) return NaN;
  return Math.max(1, Math.ceil(t - 1e-12));
}

export function formatPercent(p: number, digits = 2): string {
  if (!Number.isFinite(p)) return '—';
  return `${(p * 100).toFixed(digits)}%`;
}

export function buildChartSeries(params: {
  lower: number;
  upper: number;
  confidence?: number;
}): ChartPoint[] {
  const { lower, upper, confidence = DEFAULT_CONFIDENCE } = params;
  if (!(lower >= 1) || !(upper >= lower)) return [];

  const pGood = individualOpenProbability('good');
  const pBad = individualOpenProbability('bad');
  const points: ChartPoint[] = [];
  const maxPoints = 200;
  const span = upper - lower;
  const step = span <= maxPoints ? 1 : Math.ceil(span / maxPoints);

  for (let n = lower; n <= upper; n += step) {
    const psGood = groupSuccessProbability(pGood, n);
    const psBad = groupSuccessProbability(pBad, n);
    const photosGood = photosForConfidence(psGood, confidence);
    const photosBad = photosForConfidence(psBad, confidence);
    points.push({
      people: n,
      photosGood: Number.isFinite(photosGood) ? photosGood : NaN,
      photosBad: Number.isFinite(photosBad) ? photosBad : NaN,
    });
  }

  // Ensure upper endpoint is included when stepping.
  const last = points[points.length - 1];
  if (!last || last.people !== upper) {
    const psGood = groupSuccessProbability(pGood, upper);
    const psBad = groupSuccessProbability(pBad, upper);
    points.push({
      people: upper,
      photosGood: photosForConfidence(psGood, confidence),
      photosBad: photosForConfidence(psBad, confidence),
    });
  }

  return points;
}

export function buildBlinkFreeResult(params: {
  people: number;
  light: LightQuality;
  pOpen: number;
  chartLower: number;
  chartUpper: number;
  confidence?: number;
}): BlinkFreeResult {
  const {
    people,
    light,
    pOpen,
    chartLower,
    chartUpper,
    confidence = DEFAULT_CONFIDENCE,
  } = params;

  const pBlink = individualBlinkProbability(pOpen);
  const ps = groupSuccessProbability(pOpen, people);
  const pf = groupFailureProbability(ps);
  const photosNeeded = photosForConfidence(ps, confidence);
  const atLeastOneSuccess = Number.isFinite(photosNeeded)
    ? atLeastOneSuccessProbability(pf, photosNeeded)
    : NaN;

  const chartPoints = buildChartSeries({
    lower: chartLower,
    upper: chartUpper,
    confidence,
  });

  const chancePct = formatPercent(ps);
  const confPct = formatPercent(confidence, 0);

  const explanationChance = `You have a ${chancePct} chance of taking a blink-free photo when photographing a group of ${people} people.`;
  const explanationPhotos = Number.isFinite(photosNeeded)
    ? `You'll have to take ${photosNeeded} photo${photosNeeded === 1 ? '' : 's'} to be ${confPct} sure you'll get a good one.`
    : `With these inputs a blink-free photo is effectively impossible (success probability is zero).`;

  const summaryText = [
    `People: ${people}`,
    `Light: ${light}`,
    `P_open (individual): ${pOpen}`,
    `PS (blink-free): ${ps}`,
    `Photos for ${confPct}: ${Number.isFinite(photosNeeded) ? photosNeeded : 'n/a'}`,
  ].join(' · ');

  return {
    people,
    light,
    pOpen: clean(pOpen),
    pBlink,
    ps,
    pf,
    confidence,
    photosNeeded,
    atLeastOneSuccess,
    chartPoints,
    explanationChance,
    explanationPhotos,
    summaryText,
  };
}

export function formatResultSummary(
  result: BlinkFreeResult,
  pageUrl: string,
): string {
  return `${result.explanationChance}\n${result.explanationPhotos}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { BLINK_DURATION_SEC, BLINKS_PER_MINUTE, DEFAULT_CONFIDENCE };
export { DISCLAIMER, MODEL_NOTE };
