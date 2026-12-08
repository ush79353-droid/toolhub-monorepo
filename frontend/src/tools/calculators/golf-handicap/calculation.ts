/**
 * Golf Handicap — Course Handicap + educational WHS Index engine.
 *
 * Implemented:
 * - Course Handicap = HI × (Slope/113) + (CR − Par), nearest integer
 * - 18-hole SD = (113/Slope) × (AGS − CR − PCC), 1 decimal
 * - Pair consecutive valid 9-hole scores into 18-hole differentials
 * - WHS lowest-N table + initial adjustments for 3–6 scores
 * - Cap at 54.0
 *
 * Not implemented: soft/hard caps, ESR, net double bogey per hole,
 * expected-score second nine for unpaired 9-hole rounds.
 */

import {
  DISCLAIMER,
  MAX_HANDICAP_INDEX,
  MODEL_NOTE,
  STANDARD_SLOPE,
  type CourseHandicapResult,
  type GolfRoundInput,
  type HandicapIndexResult,
  type ScoreDifferentialRow,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function roundNearest(n: number): number {
  return Math.round(n);
}

/** Course Handicap (WHS playing handicap base before tee-set playing handicaps). */
export function calculateCourseHandicap(
  handicapIndex: number,
  slopeRating: number,
  courseRating: number,
  par: number,
): number {
  const raw =
    handicapIndex * (slopeRating / STANDARD_SLOPE) + (courseRating - par);
  return roundNearest(raw);
}

export function buildCourseHandicapResult(args: {
  handicapIndex: number;
  courseRating: number;
  slopeRating: number;
  par: number;
}): CourseHandicapResult {
  const courseHandicap = calculateCourseHandicap(
    args.handicapIndex,
    args.slopeRating,
    args.courseRating,
    args.par,
  );
  return {
    ...args,
    courseHandicap,
    formula: `${args.handicapIndex} × (${args.slopeRating}/113) + (${args.courseRating} − ${args.par})`,
    summaryText: `Course Handicap ${courseHandicap} (HI ${args.handicapIndex}, Slope ${args.slopeRating}, CR ${args.courseRating}, Par ${args.par})`,
  };
}

export function calculateScoreDifferential(
  adjustedGrossScore: number,
  courseRating: number,
  slopeRating: number,
  pcc: number,
): number {
  const raw =
    (STANDARD_SLOPE / slopeRating) *
    (adjustedGrossScore - courseRating - pcc);
  return round1(raw);
}

/**
 * WHS table: how many lowest differentials to average, plus initial adjustment.
 * Source: USGA/R&A WHS Rules of Handicapping (lowest Score Differentials table).
 */
export function whsSelection(eligibleCount: number): {
  useCount: number;
  adjustment: number;
} | null {
  if (eligibleCount < 3) return null;
  if (eligibleCount === 3) return { useCount: 1, adjustment: -2.0 };
  if (eligibleCount === 4) return { useCount: 1, adjustment: -1.0 };
  if (eligibleCount === 5) return { useCount: 1, adjustment: 0 };
  if (eligibleCount === 6) return { useCount: 2, adjustment: -1.0 };
  if (eligibleCount <= 8) return { useCount: 2, adjustment: 0 };
  if (eligibleCount <= 11) return { useCount: 3, adjustment: 0 };
  if (eligibleCount <= 14) return { useCount: 4, adjustment: 0 };
  if (eligibleCount <= 16) return { useCount: 5, adjustment: 0 };
  if (eligibleCount <= 18) return { useCount: 6, adjustment: 0 };
  if (eligibleCount === 19) return { useCount: 7, adjustment: 0 };
  return { useCount: 8, adjustment: 0 }; // 20+
}

export function calculateHandicapIndexFromDifferentials(
  differentials: number[],
): { handicapIndex: number; used: number[]; adjustment: number } | null {
  const sorted = [...differentials].sort((a, b) => a - b);
  const sel = whsSelection(sorted.length);
  if (!sel) return null;
  const used = sorted.slice(0, sel.useCount);
  const avg = used.reduce((s, v) => s + v, 0) / used.length;
  let hi = round1(avg + sel.adjustment);
  if (hi > MAX_HANDICAP_INDEX) hi = MAX_HANDICAP_INDEX;
  if (hi < 0) hi = 0;
  return { handicapIndex: hi, used, adjustment: sel.adjustment };
}

type ParsedRound =
  | {
      kind: '18';
      label: string;
      cr: number;
      slope: number;
      score: number;
      pcc: number;
    }
  | {
      kind: '9';
      label: string;
      cr: number;
      slope: number;
      score: number;
      pcc: number;
    }
  | { kind: 'empty'; label: string }
  | { kind: 'invalid'; label: string; reason: string };

function parseRound(round: GolfRoundInput, index: number): ParsedRound {
  const label = `Round ${index + 1}`;
  const cr = parseNumber(round.courseRating);
  const slope = parseNumber(round.slopeRating);
  const s18 = parseNumber(round.score18);
  const s9 = parseNumber(round.score9);
  const pcc = parseNumber(round.pcc.trim() === '' ? '0' : round.pcc) ?? 0;

  const hasAny =
    round.courseRating.trim() ||
    round.slopeRating.trim() ||
    round.score18.trim() ||
    round.score9.trim();
  if (!hasAny) return { kind: 'empty', label };

  if (s18 != null && s9 != null) {
    return {
      kind: 'invalid',
      label,
      reason: 'Enter either an 18-hole or 9-hole score, not both.',
    };
  }
  if (s18 == null && s9 == null) {
    return {
      kind: 'invalid',
      label,
      reason: 'Enter an 18-hole or 9-hole score.',
    };
  }
  if (cr == null || slope == null) {
    return {
      kind: 'invalid',
      label,
      reason: 'Course rating and slope are required.',
    };
  }
  if (slope < 55 || slope > 155) {
    return {
      kind: 'invalid',
      label,
      reason: 'Slope rating is typically 55–155.',
    };
  }
  if (s18 != null) {
    if (s18 < 30 || s18 > 200) {
      return { kind: 'invalid', label, reason: '18-hole score looks invalid.' };
    }
    if (pcc < -1 || pcc > 3) {
      return {
        kind: 'invalid',
        label,
        reason: 'PCC is typically −1 to +3.',
      };
    }
    return { kind: '18', label, cr, slope, score: s18, pcc };
  }
  if (s9! < 15 || s9! > 120) {
    return { kind: 'invalid', label, reason: '9-hole score looks invalid.' };
  }
  return { kind: '9', label, cr, slope, score: s9!, pcc };
}

export function processRoundsToDifferentials(rounds: GolfRoundInput[]): {
  rows: ScoreDifferentialRow[];
  eligible: number[];
  warnings: string[];
} {
  const rows: ScoreDifferentialRow[] = [];
  const eligible: number[] = [];
  const warnings: string[] = [];
  const pending9: Extract<ParsedRound, { kind: '9' }>[] = [];

  rounds.forEach((round, i) => {
    const parsed = parseRound(round, i);
    if (parsed.kind === 'empty') {
      rows.push({
        roundLabel: parsed.label,
        differential: null,
        status: 'ignored',
        detail: 'Empty — skipped',
      });
      return;
    }
    if (parsed.kind === 'invalid') {
      rows.push({
        roundLabel: parsed.label,
        differential: null,
        status: 'invalid',
        detail: parsed.reason,
      });
      return;
    }
    if (parsed.kind === '18') {
      const d = calculateScoreDifferential(
        parsed.score,
        parsed.cr,
        parsed.slope,
        parsed.pcc,
      );
      eligible.push(d);
      rows.push({
        roundLabel: parsed.label,
        differential: d,
        status: 'eligible',
        detail: '18-hole differential',
      });
      return;
    }

    // 9-hole — pair with previous unpaired 9
    pending9.push(parsed);
    if (pending9.length === 2) {
      const a = pending9[0]!;
      const b = pending9[1]!;
      pending9.length = 0;
      const combinedScore = a.score + b.score;
      const combinedCr = a.cr + b.cr;
      const combinedSlope = roundNearest((a.slope + b.slope) / 2);
      const combinedPcc = a.pcc + b.pcc;
      const d = calculateScoreDifferential(
        combinedScore,
        combinedCr,
        combinedSlope,
        combinedPcc,
      );
      eligible.push(d);
      rows.push({
        roundLabel: `${a.label} + ${b.label}`,
        differential: d,
        status: 'eligible',
        detail: `Paired 9-hole → 18-hole SD (avg slope ${combinedSlope})`,
      });
    } else {
      rows.push({
        roundLabel: parsed.label,
        differential: null,
        status: 'held-9',
        detail: '9-hole held — needs another 9-hole to pair',
      });
    }
  });

  if (pending9.length === 1) {
    warnings.push(
      'One unpaired 9-hole score is held and not used until paired with another 9-hole round. Expected-score second-nine posting is not simulated here.',
    );
  }
  if (rows.some((r) => r.status === 'invalid')) {
    warnings.push('Some rounds were invalid and excluded from the index.');
  }

  return { rows, eligible, warnings };
}

export function calculateHandicapIndex(
  rounds: GolfRoundInput[],
): HandicapIndexResult | null {
  const { rows, eligible, warnings } = processRoundsToDifferentials(rounds);
  if (eligible.length < 3) {
    return {
      handicapIndex: NaN,
      eligibleCount: eligible.length,
      usedCount: 0,
      adjustment: 0,
      differentials: rows,
      usedDifferentials: [],
      warnings: [
        ...warnings,
        `Need at least 3 eighteen-hole-equivalent differentials (have ${eligible.length}).`,
      ],
      summaryText: 'Insufficient eligible scores for a Handicap Index.',
    };
  }

  const computed = calculateHandicapIndexFromDifferentials(eligible);
  if (!computed) return null;

  const usedSet = new Set(computed.used);
  // Mark used rows: match by differential value among eligible (lowest N)
  const usedCopy = [...computed.used];
  const marked = rows.map((r) => {
    if (r.differential == null || r.status !== 'eligible') return r;
    const idx = usedCopy.indexOf(r.differential);
    if (idx >= 0) {
      usedCopy.splice(idx, 1);
      return { ...r, status: 'used' as const, detail: `${r.detail} · used in HI` };
    }
    return r;
  });

  void usedSet;

  return {
    handicapIndex: computed.handicapIndex,
    eligibleCount: eligible.length,
    usedCount: computed.used.length,
    adjustment: computed.adjustment,
    differentials: marked,
    usedDifferentials: computed.used,
    warnings,
    summaryText: `Handicap Index ${computed.handicapIndex.toFixed(1)} from ${computed.used.length} of ${eligible.length} differentials`,
  };
}

export function formatCourseSummary(
  result: CourseHandicapResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

export function formatIndexSummary(
  result: HandicapIndexResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
