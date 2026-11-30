/**
 * GMAT Score Calculator — pure estimation helpers.
 * Official scoring is proprietary; this module uses a documented unofficial
 * linear planning approximation plus optional GMAC concordance percentiles.
 */

import {
  METHOD_LABEL,
  PERCENTILE_DATASET,
  SECTION_LABELS,
  SECTION_MAX,
  SECTION_MIN,
  TOTAL_MAX,
  TOTAL_MIN,
  TOTAL_STEP,
  type AttemptCompare,
  type GmatScoreResult,
  type ScoreCombination,
  type SectionAnalysis,
  type SectionKey,
  type StudyPlan,
} from './types';

/** Focus total → percentile (GMAC concordance, Published Aug. 2026). */
const TOTAL_PERCENTILES: Readonly<Record<number, number>> = {
  805: 100.0,
  795: 100.0,
  785: 100.0,
  775: 100.0,
  765: 99.9,
  755: 99.8,
  745: 99.6,
  735: 99.4,
  725: 98.9,
  715: 98.6,
  705: 97.5,
  695: 96.9,
  685: 95.1,
  675: 94.0,
  665: 91.2,
  655: 89.6,
  645: 85.6,
  635: 80.9,
  625: 78.2,
  615: 75.4,
  605: 69.4,
  595: 66.3,
  585: 59.9,
  575: 56.7,
  565: 50.4,
  555: 47.4,
  545: 41.7,
  535: 39.1,
  525: 34.0,
  515: 31.6,
  505: 27.3,
  495: 25.4,
  485: 21.7,
  475: 20.1,
  465: 17.1,
  455: 15.7,
  445: 13.2,
  435: 12.1,
  425: 10.2,
  415: 9.3,
  405: 7.7,
  395: 7.0,
  385: 5.8,
  375: 5.2,
  365: 4.3,
  355: 3.9,
  345: 3.1,
  335: 2.8,
  325: 2.2,
  315: 2.0,
  305: 1.5,
  295: 1.3,
  285: 1.0,
  275: 0.9,
  265: 0.7,
  255: 0.6,
  245: 0.4,
  235: 0.4,
  225: 0.3,
  215: 0.3,
  205: 0.2,
};

export const DISCLAIMER =
  "Your estimated score is based on an unofficial calculation model. Your actual GMAT score is determined by GMAC's scoring algorithm and may differ.";

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function isValidSectionScore(n: number): boolean {
  return Number.isInteger(n) && n >= SECTION_MIN && n <= SECTION_MAX;
}

export function isValidTotalScore(n: number): boolean {
  return (
    Number.isInteger(n) &&
    n >= TOTAL_MIN &&
    n <= TOTAL_MAX &&
    (n - TOTAL_MIN) % TOTAL_STEP === 0 &&
    n % 10 === 5
  );
}

export function validTotalScores(): number[] {
  const out: number[] = [];
  for (let s = TOTAL_MIN; s <= TOTAL_MAX; s += TOTAL_STEP) out.push(s);
  return out;
}

/**
 * Unofficial linear planning approximation:
 * S = 205 + (600/90) * (Q + V + D − 180)
 * then round to nearest valid total (ends in 5, step 10) and clamp 205–805.
 */
export function estimateTotalLinear(
  quant: number,
  verbal: number,
  dataInsights: number
): number {
  const raw = 205 + (600 / 90) * (quant + verbal + dataInsights - 180);
  const rounded = 205 + 10 * Math.round((raw - 205) / 10);
  return Math.min(TOTAL_MAX, Math.max(TOTAL_MIN, rounded));
}

export function lookupTotalPercentile(total: number): number | null {
  if (!isValidTotalScore(total)) return null;
  const p = TOTAL_PERCENTILES[total];
  return p === undefined ? null : p;
}

export function sectionPositionPercent(score: number): number {
  return roundN(
    ((score - SECTION_MIN) / (SECTION_MAX - SECTION_MIN)) * 100,
    1
  );
}

export function analyzeSections(
  quant: number,
  verbal: number,
  dataInsights: number
): {
  sections: SectionAnalysis[];
  strongest: SectionKey;
  weakest: SectionKey;
  spread: number;
  average: number;
} {
  const entries: { key: SectionKey; score: number }[] = [
    { key: 'quant', score: quant },
    { key: 'verbal', score: verbal },
    { key: 'dataInsights', score: dataInsights },
  ];
  let strongest = entries[0]!;
  let weakest = entries[0]!;
  for (const e of entries) {
    if (e.score > strongest.score) strongest = e;
    if (e.score < weakest.score) weakest = e;
  }
  return {
    sections: entries.map((e) => ({
      key: e.key,
      label: SECTION_LABELS[e.key],
      score: e.score,
      positionPercent: sectionPositionPercent(e.score),
    })),
    strongest: strongest.key,
    weakest: weakest.key,
    spread: strongest.score - weakest.score,
    average: roundN((quant + verbal + dataInsights) / 3, 2),
  };
}

const COMBO_LIMIT = 40;

export function findScoreCombinations(
  target: number,
  minQ: number,
  minV: number,
  minD: number
): ScoreCombination[] {
  const matches: ScoreCombination[] = [];
  for (let q = Math.max(SECTION_MIN, minQ); q <= SECTION_MAX; q++) {
    for (let v = Math.max(SECTION_MIN, minV); v <= SECTION_MAX; v++) {
      for (let d = Math.max(SECTION_MIN, minD); d <= SECTION_MAX; d++) {
        const est = estimateTotalLinear(q, v, d);
        if (est === target) {
          matches.push({
            quant: q,
            verbal: v,
            dataInsights: d,
            estimatedTotal: est,
          });
          if (matches.length >= COMBO_LIMIT) return matches;
        }
      }
    }
  }
  return matches;
}

export function compareAttempts(
  aQ: number,
  aV: number,
  aD: number,
  bQ: number,
  bV: number,
  bD: number
): AttemptCompare {
  const aEst = estimateTotalLinear(aQ, aV, aD);
  const bEst = estimateTotalLinear(bQ, bV, bD);
  const deltas = [
    { name: 'Quantitative Reasoning', d: bQ - aQ },
    { name: 'Verbal Reasoning', d: bV - aV },
    { name: 'Data Insights', d: bD - aD },
  ];
  let strongest = deltas[0]!;
  let weakest = deltas[0]!;
  for (const x of deltas) {
    if (x.d > strongest.d) strongest = x;
    if (x.d < weakest.d) weakest = x;
  }
  return {
    a: { quant: aQ, verbal: aV, data: aD, estimated: aEst },
    b: { quant: bQ, verbal: bV, data: bD, estimated: bEst },
    deltaQuant: bQ - aQ,
    deltaVerbal: bV - aV,
    deltaData: bD - aD,
    deltaTotal: bEst - aEst,
    strongest: strongest.name,
    weakest: weakest.name,
  };
}

/** Date-only difference in whole calendar weeks (floor), no TZ shift. */
export function weeksUntilIso(startIso: string, examIso: string): number | null {
  const parse = (iso: string): number | null => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
    if (!m) return null;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    const t = Date.UTC(y, mo - 1, d);
    if (Number.isNaN(t)) return null;
    return t;
  };
  const a = parse(startIso);
  const b = parse(examIso);
  if (a === null || b === null) return null;
  const days = Math.floor((b - a) / 86_400_000);
  if (days < 0) return null;
  return Math.floor(days / 7);
}

export function buildStudyPlan(
  weeks: number,
  weeklyHours: number,
  quant: number,
  verbal: number,
  dataInsights: number
): StudyPlan {
  const available = roundN(weeks * weeklyHours, 1);
  const analysis = analyzeSections(quant, verbal, dataInsights);
  const base = available / 3;
  // Weight more hours toward weaker sections (illustrative, not predictive).
  const scores: Record<SectionKey, number> = {
    quant,
    verbal,
    dataInsights,
  };
  const weakness = (k: SectionKey) => SECTION_MAX - scores[k] + 1;
  const wQ = weakness('quant');
  const wV = weakness('verbal');
  const wD = weakness('dataInsights');
  const wSum = wQ + wV + wD;
  const allocation = {
    quant: roundN((available * wQ) / wSum, 1),
    verbal: roundN((available * wV) / wSum, 1),
    dataInsights: roundN((available * wD) / wSum, 1),
  };
  void base;
  const priorities = [
    `Prioritize ${SECTION_LABELS[analysis.weakest]} (lowest section score).`,
    `Protect ${SECTION_LABELS[analysis.strongest]} with lighter maintenance review.`,
    'Balance timed practice across Quant, Verbal, and Data Insights.',
  ];
  return { weeksUntilExam: weeks, availableHours: available, allocation, priorities };
}

export function computeGmatScore(args: {
  mode: 'estimate' | 'official';
  quant: number;
  verbal: number;
  dataInsights: number;
  officialTotal: number | null;
  targetTotal: number | null;
  sim: { quant: number; verbal: number; dataInsights: number } | null;
  combo: {
    target: number;
    minQ: number;
    minV: number;
    minD: number;
  } | null;
  compare: {
    aQ: number;
    aV: number;
    aD: number;
    bQ: number;
    bV: number;
    bD: number;
  } | null;
  study: {
    weeks: number;
    weeklyHours: number;
  } | null;
}): GmatScoreResult {
  const { quant, verbal, dataInsights } = args;
  const analysis = analyzeSections(quant, verbal, dataInsights);
  const estimated = estimateTotalLinear(quant, verbal, dataInsights);
  const isOfficial =
    args.mode === 'official' &&
    args.officialTotal !== null &&
    isValidTotalScore(args.officialTotal);
  const displayed = isOfficial ? args.officialTotal : estimated;
  const pct =
    displayed !== null ? lookupTotalPercentile(displayed) : null;

  let simulatedTotal: number | null = null;
  let simulatedDelta: number | null = null;
  if (args.sim) {
    simulatedTotal = estimateTotalLinear(
      args.sim.quant,
      args.sim.verbal,
      args.sim.dataInsights
    );
    simulatedDelta = simulatedTotal - estimated;
  }

  const combinations = args.combo
    ? findScoreCombinations(
        args.combo.target,
        args.combo.minQ,
        args.combo.minV,
        args.combo.minD
      )
    : [];

  const compare = args.compare
    ? compareAttempts(
        args.compare.aQ,
        args.compare.aV,
        args.compare.aD,
        args.compare.bQ,
        args.compare.bV,
        args.compare.bD
      )
    : null;

  const study =
    args.study !== null
      ? buildStudyPlan(
          args.study.weeks,
          args.study.weeklyHours,
          quant,
          verbal,
          dataInsights
        )
      : null;

  const scoreGap =
    args.targetTotal !== null && displayed !== null
      ? args.targetTotal - displayed
      : null;

  return {
    mode: args.mode,
    quant,
    verbal,
    dataInsights,
    sectionSum: quant + verbal + dataInsights,
    averageSection: analysis.average,
    estimatedTotal: estimated,
    displayedTotal: displayed,
    isOfficialReported: isOfficial,
    methodLabel: isOfficial
      ? 'User-reported official GMAT total (not recalculated)'
      : METHOD_LABEL,
    disclaimer: DISCLAIMER,
    strongest: analysis.strongest,
    weakest: analysis.weakest,
    sectionSpread: analysis.spread,
    sections: analysis.sections,
    totalPercentile: pct,
    percentileNote:
      pct !== null
        ? `${PERCENTILE_DATASET.source}; ${PERCENTILE_DATASET.published}; data ${PERCENTILE_DATASET.dataPeriod}. Percentiles update annually.`
        : 'Official percentile data is currently unavailable for this total.',
    sectionPercentileNote:
      'Official percentile data is currently unavailable for individual section scores in this tool.',
    targetTotal: args.targetTotal,
    scoreGap,
    simulatedTotal,
    simulatedDelta,
    combinations,
    compare,
    study,
  };
}

export function formatResultSummary(
  result: GmatScoreResult,
  pageUrl: string
): string {
  const lines = [
    'Omega Calculators',
    'GMAT Score Calculator',
    '',
    `Quantitative Reasoning: ${result.quant}`,
    `Verbal Reasoning: ${result.verbal}`,
    `Data Insights: ${result.dataInsights}`,
    '',
  ];
  if (result.isOfficialReported && result.displayedTotal !== null) {
    lines.push(
      `Official GMAT Score (user-reported): ${result.displayedTotal}/805`
    );
  } else if (result.estimatedTotal !== null) {
    lines.push(`Estimated GMAT Score: ${result.estimatedTotal}/805`);
  }
  lines.push(`Method: ${result.methodLabel}`);
  if (result.totalPercentile !== null) {
    lines.push(`Percentile (GMAC table): ${result.totalPercentile}%`);
  }
  lines.push('', 'Note: This is not an official GMAT score.', '', pageUrl);
  return lines.join('\n');
}

export { PERCENTILE_DATASET };
