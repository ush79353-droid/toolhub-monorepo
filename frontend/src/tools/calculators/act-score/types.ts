/**
 * ACT Score Calculator — classic raw→scaled estimate + composite.
 */

import type { ActSection } from './conversion-tables';
import { SECTION_MAX } from './conversion-tables';

export type { ActSection };
export { SECTION_MAX };

export const COMPOSITE_MIN = 1;
export const COMPOSITE_MAX = 36;

export const MODEL_NOTE =
  'Each section raw score converts via an illustrative classic-format table (E/75, M/60, R/40, S/40). Composite = round((E+M+R+S)/4). Estimates only — official concordance varies by ACT form.';

export const DISCLAIMER =
  'Not an official ACT score report. Raw-to-scaled conversion differs by test form. Use for practice planning only.';

export const GUIDANCE_NOTE =
  'Select raw correct counts for English, Math, Reading, and Science. Scaled section scores and the composite appear when all four are set.';

export interface ActScoreInput {
  englishRaw: string;
  mathRaw: string;
  readingRaw: string;
  scienceRaw: string;
}

export interface ActSectionBreakdown {
  section: ActSection;
  label: string;
  raw: number;
  scaled: number;
  maxRaw: number;
}

export interface ActScoreResult {
  english: ActSectionBreakdown;
  math: ActSectionBreakdown;
  reading: ActSectionBreakdown;
  science: ActSectionBreakdown;
  averageExact: number;
  composite: number;
  interpretation: string;
  summaryText: string;
  explanation: string;
}

export interface ActScoreFieldErrors {
  form?: string;
  englishRaw?: string;
  mathRaw?: string;
  readingRaw?: string;
  scienceRaw?: string;
}

export function createDefaultInput(): ActScoreInput {
  return {
    englishRaw: '',
    mathRaw: '',
    readingRaw: '',
    scienceRaw: '',
  };
}

export function createEmptyInput(): ActScoreInput {
  return createDefaultInput();
}

export function createBlankInput(): ActScoreInput {
  return createDefaultInput();
}

export function rawOptions(max: number): readonly number[] {
  return Array.from({ length: max + 1 }, (_, i) => i);
}
