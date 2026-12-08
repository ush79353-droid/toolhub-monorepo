/**
 * ACT Score Calculator — pure scoring engine (estimate tables).
 */

import {
  CONVERSION_SOURCE,
  SECTION_MAX,
  SECTION_TABLES,
  type ActSection,
} from './conversion-tables';
import {
  COMPOSITE_MAX,
  COMPOSITE_MIN,
  DISCLAIMER,
  MODEL_NOTE,
  type ActScoreResult,
  type ActSectionBreakdown,
} from './types';

export { CONVERSION_SOURCE };

export function convertRawToScaled(
  section: ActSection,
  rawScore: number,
): number | null {
  if (!Number.isInteger(rawScore)) return null;
  const max = SECTION_MAX[section];
  if (rawScore < 0 || rawScore > max) return null;
  const scaled = SECTION_TABLES[section][rawScore];
  if (
    !Number.isInteger(scaled) ||
    scaled < COMPOSITE_MIN ||
    scaled > COMPOSITE_MAX
  ) {
    return null;
  }
  return scaled;
}

/** ACT composite: average of four scaled scores, nearest whole number (half up). */
export function compositeFromScaled(
  english: number,
  math: number,
  reading: number,
  science: number,
): number {
  const avg = (english + math + reading + science) / 4;
  const rounded = Math.round(avg);
  return Math.min(COMPOSITE_MAX, Math.max(COMPOSITE_MIN, rounded));
}

export function interpretComposite(composite: number): string {
  if (composite >= 30) {
    return 'Competitive composite (≈30+) for many selective colleges — goals still depend on schools and scholarships.';
  }
  if (composite >= 24) {
    return 'Generally strong composite (≈24+) in many admissions contexts — verify target school ranges.';
  }
  if (composite >= 17) {
    return 'Near typical national middle ranges reported in recent ACT summaries — compare with your target colleges.';
  }
  return 'Below common national mid-range bands — practice and retakes can raise section scores.';
}

function breakdown(
  section: ActSection,
  label: string,
  raw: number,
  scaled: number,
): ActSectionBreakdown {
  return {
    section,
    label,
    raw,
    scaled,
    maxRaw: SECTION_MAX[section],
  };
}

export function formatResultSummary(
  result: ActScoreResult,
  pageUrl: string,
): string {
  return [
    `English ${result.english.raw}→${result.english.scaled}`,
    `Math ${result.math.raw}→${result.math.scaled}`,
    `Reading ${result.reading.raw}→${result.reading.scaled}`,
    `Science ${result.science.raw}→${result.science.scaled}`,
    `Composite ${result.composite}`,
    pageUrl,
  ].join('\n');
}

export function buildActScoreResult(args: {
  englishRaw: number;
  mathRaw: number;
  readingRaw: number;
  scienceRaw: number;
}): ActScoreResult | null {
  const e = convertRawToScaled('english', args.englishRaw);
  const m = convertRawToScaled('math', args.mathRaw);
  const r = convertRawToScaled('reading', args.readingRaw);
  const s = convertRawToScaled('science', args.scienceRaw);
  if (e == null || m == null || r == null || s == null) return null;

  const averageExact = (e + m + r + s) / 4;
  const composite = compositeFromScaled(e, m, r, s);
  const interpretation = interpretComposite(composite);

  return {
    english: breakdown('english', 'English', args.englishRaw, e),
    math: breakdown('math', 'Mathematics', args.mathRaw, m),
    reading: breakdown('reading', 'Reading', args.readingRaw, r),
    science: breakdown('science', 'Science', args.scienceRaw, s),
    averageExact,
    composite,
    interpretation,
    summaryText: `Composite ${composite} (E${e} M${m} R${r} S${s})`,
    explanation: `Scaled ${e}+${m}+${r}+${s} = ${e + m + r + s}; avg ${averageExact.toFixed(2)} → composite ${composite}. ${CONVERSION_SOURCE}`,
  };
}

export { DISCLAIMER, MODEL_NOTE };
