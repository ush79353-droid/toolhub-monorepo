/**
 * Illustrative classic ACT raw→scaled tables (English /75, Math /60, Reading /40, Science /40).
 *
 * Source model: representative practice-form style curve for the classic four-section ACT,
 * calibrated so English raw 45 → scaled 21 (matches Omni ACT FAQ example). Official ACT
 * concordance varies by test form — these values are estimates for planning only, not an
 * official ACT score report.
 *
 * Tables are monotonically non-decreasing; raw 0 → 1; section max → 36.
 */

export type ActSection = 'english' | 'math' | 'reading' | 'science';

export const SECTION_MAX: Record<ActSection, number> = {
  english: 75,
  math: 60,
  reading: 40,
  science: 40,
};

export const CONVERSION_SOURCE =
  'Illustrative classic-format estimate (E75/M60/R40/S40), calibrated to English raw 45 → scaled 21. Not an official ACT concordance table.';

/** Build a dense 0..max table by linear interpolation between integer anchors. */
function interpolateTable(
  max: number,
  anchors: readonly (readonly [number, number])[],
): readonly number[] {
  const sorted = [...anchors].sort((a, b) => a[0] - b[0]);
  const out: number[] = [];
  for (let raw = 0; raw <= max; raw++) {
    let i = 0;
    while (i < sorted.length - 1 && sorted[i + 1][0] < raw) i++;
    const [r0, s0] = sorted[i];
    const [r1, s1] = sorted[Math.min(i + 1, sorted.length - 1)];
    if (r0 === r1) {
      out.push(s0);
      continue;
    }
    const t = (raw - r0) / (r1 - r0);
    out.push(Math.round(s0 + t * (s1 - s0)));
  }
  // Enforce monotone + bounds
  for (let i = 1; i < out.length; i++) {
    if (out[i] < out[i - 1]) out[i] = out[i - 1];
    if (out[i] > 36) out[i] = 36;
    if (out[i] < 1) out[i] = 1;
  }
  out[0] = 1;
  out[max] = 36;
  return out;
}

/**
 * English anchors — mid curve set so raw 45 ≈ 21.
 */
export const ENGLISH_SCALED: readonly number[] = interpolateTable(75, [
  [0, 1],
  [5, 4],
  [10, 8],
  [15, 10],
  [20, 12],
  [25, 14],
  [30, 16],
  [35, 18],
  [40, 19],
  [45, 21],
  [50, 23],
  [55, 25],
  [60, 28],
  [65, 31],
  [70, 34],
  [75, 36],
]);

export const MATH_SCALED: readonly number[] = interpolateTable(60, [
  [0, 1],
  [5, 6],
  [10, 10],
  [15, 14],
  [20, 17],
  [25, 19],
  [30, 21],
  [35, 24],
  [40, 27],
  [45, 30],
  [50, 32],
  [55, 34],
  [60, 36],
]);

export const READING_SCALED: readonly number[] = interpolateTable(40, [
  [0, 1],
  [4, 6],
  [8, 10],
  [12, 14],
  [16, 18],
  [20, 21],
  [24, 25],
  [28, 28],
  [32, 31],
  [36, 34],
  [40, 36],
]);

export const SCIENCE_SCALED: readonly number[] = interpolateTable(40, [
  [0, 1],
  [4, 5],
  [8, 9],
  [12, 13],
  [16, 17],
  [20, 20],
  [24, 24],
  [28, 27],
  [32, 31],
  [36, 34],
  [40, 36],
]);

export const SECTION_TABLES: Record<ActSection, readonly number[]> = {
  english: ENGLISH_SCALED,
  math: MATH_SCALED,
  reading: READING_SCALED,
  science: SCIENCE_SCALED,
};
