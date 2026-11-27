/**
 * Alvarado Score (MANTRELS) — educational appendicitis likelihood.
 *
 * Migration 1, Anorexia 1, Nausea/vomiting 1,
 * RLQ tenderness 2, Rebound 1, Elevated temperature 1,
 * Leukocytosis 2, Left shift 1. Total 0–10.
 *
 * Source: Alvarado A. A practical score for the early diagnosis of acute
 * appendicitis. Ann Emerg Med. 1986;15(5):557-564.
 */

import type { AlvaradoScoreInput, AlvaradoScoreResult } from './types';

export const SOURCE_NOTE =
  'Alvarado A. Ann Emerg Med. 1986;15(5):557-564 (MANTRELS). Educational clinical score only.';

export const DISCLAIMER =
  'Educational screening score only — not a diagnosis or surgical decision. Imaging and clinical judgment are required.';

export function calculateAlvaradoScore(
  input: AlvaradoScoreInput,
): AlvaradoScoreResult {
  const signs =
    (input.rlqTenderness ? 2 : 0) +
    (input.reboundTenderness ? 1 : 0) +
    (input.fever === 'yes' ? 1 : 0);

  const symptoms =
    (input.migration ? 1 : 0) +
    (input.anorexia ? 1 : 0) +
    (input.nausea ? 1 : 0);

  const labs =
    (input.leukocytosis === 'yes' ? 2 : 0) + (input.leftShift ? 1 : 0);

  const total = signs + symptoms + labs;

  return {
    total,
    signs,
    symptoms,
    labs,
    interpretation: interpret(total),
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function interpret(total: number): string {
  if (total <= 4) {
    return `Score ${total}/10 — appendicitis unlikely in the original Alvarado framing; clinical correlation still required.`;
  }
  if (total <= 6) {
    return `Score ${total}/10 — compatible with appendicitis; further evaluation is often considered.`;
  }
  if (total <= 8) {
    return `Score ${total}/10 — probable appendicitis in the original framing; urgent clinical assessment.`;
  }
  return `Score ${total}/10 — highly suggestive of appendicitis in the original framing; urgent clinical assessment.`;
}
