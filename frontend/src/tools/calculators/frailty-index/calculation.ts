/**
 * Frailty Index (FI) — Rockwood cumulative deficit model.
 *
 * FI = health deficits present ÷ health deficits measured (values in [0, 1]).
 * Also expressible as FI × 100%.
 *
 * Example (Omni Calculator / teaching FAQ): 5 present of 40 measured →
 * FI = 5/40 = 0.125 (12.5%).
 *
 * Sample 40-deficit labels follow the CSHA self-report deficit list in
 * Rockwood K, Mitnitski A — Clin Geriatr Med 2011;27(1):17-26, Table 1,
 * aligned with Searle SD et al. BMC Geriatrics 2008;8:24.
 *
 * This is deficit accumulation (many health variables), not the Clinical
 * Frailty Scale or the Fried frailty phenotype.
 *
 * Educational geriatric context only — not a diagnosis or care plan.
 */

import type {
  DeficitAnswer,
  FrailtyDeficitKey,
  FrailtyIndexInput,
  FrailtyIndexResult,
} from './types';
import { FRAILTY_DEFICIT_ITEMS } from './types';

export const SOURCE_NOTE =
  'Rockwood cumulative deficit frailty index: FI = deficits present ÷ deficits measured (Searle SD et al., BMC Geriatr Med 2008;8:24; Rockwood K & Mitnitski A, Clin Geriatr Med 2011).';

export const DISCLAIMER =
  'Educational frailty-index worksheet for teaching deficit accumulation. It is not the Clinical Frailty Scale, not the Fried phenotype, and not personal medical advice. Clinicians should use validated instruments and local protocols.';

export const SAMPLE_QUESTIONNAIRE_SIZE = FRAILTY_DEFICIT_ITEMS.length;

export function countFromQuestionnaire(
  questionnaire: Record<FrailtyDeficitKey, DeficitAnswer>,
): { present: number; measured: number } {
  let present = 0;
  let measured = 0;
  for (const { key } of FRAILTY_DEFICIT_ITEMS) {
    const answer = questionnaire[key];
    if (answer === '') continue;
    measured += 1;
    if (answer === 'yes') present += 1;
  }
  return { present, measured };
}

export function mergeInputCounts(input: FrailtyIndexInput): {
  present: number | null;
  measured: number | null;
} {
  if (input.showSampleQuestionnaire) {
    const { present, measured } = countFromQuestionnaire(input.questionnaire);
    return { present, measured: measured > 0 ? measured : null };
  }
  const present = parseNonNegativeInt(input.deficitsPresent);
  const measured = parseNonNegativeInt(input.deficitsMeasured);
  if (present === null && measured === null) {
    return { present: null, measured: null };
  }
  return { present, measured };
}

function parseNonNegativeInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') return null;
  if (!/^\d+$/.test(trimmed)) return Number.NaN;
  return Number.parseInt(trimmed, 10);
}

export function computeFrailtyIndex(
  present: number,
  measured: number,
): number | null {
  if (!Number.isInteger(present) || !Number.isInteger(measured)) return null;
  if (measured <= 0 || present < 0 || present > measured) return null;
  return present / measured;
}

export function formatFrailtyIndex(value: number): string {
  if (!Number.isFinite(value) || value < 0 || value > 1) return '';
  const rounded = Math.round(value * 10_000) / 10_000;
  return String(rounded);
}

export function formatFrailtyPercent(value: number): string {
  if (!Number.isFinite(value) || value < 0 || value > 1) return '';
  const pct = value * 100;
  const rounded =
    Math.abs(pct - Math.round(pct)) < 1e-9
      ? String(Math.round(pct))
      : String(Math.round(pct * 10) / 10);
  return `${rounded}%`;
}

/** Prompt fixture: 5 / 40 → 0.125 */
export function exampleFiveOfForty(): { present: number; measured: number; fi: number } {
  const present = 5;
  const measured = 40;
  const fi = computeFrailtyIndex(present, measured);
  if (fi === null) throw new Error('fixture');
  return { present, measured, fi };
}

export function calculateFrailtyIndex(
  present: number,
  measured: number,
): FrailtyIndexResult | null {
  const frailtyIndex = computeFrailtyIndex(present, measured);
  if (frailtyIndex === null) return null;
  return {
    frailtyIndex,
    formattedFrailtyIndex: formatFrailtyIndex(frailtyIndex),
    formattedPercent: formatFrailtyPercent(frailtyIndex),
    deficitsPresent: present,
    deficitsMeasured: measured,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function syncQuestionnaireToCounts(
  input: FrailtyIndexInput,
): FrailtyIndexInput {
  if (!input.showSampleQuestionnaire) return input;
  const { present, measured } = countFromQuestionnaire(input.questionnaire);
  return {
    ...input,
    deficitsPresent: measured > 0 ? String(present) : '',
    deficitsMeasured: measured > 0 ? String(measured) : '',
  };
}