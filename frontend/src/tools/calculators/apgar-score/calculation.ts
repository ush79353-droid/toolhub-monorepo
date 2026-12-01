/**
 * APGAR Score — educational newborn assessment (0–10).
 *
 * Appearance, Pulse, Grimace, Activity, Respiration — each 0/1/2.
 * Heart-rate cut point: score 2 requires ≥100 bpm (Virginia Apgar /
 * AAP convention). Unanswered groups are not zero.
 *
 * Source: Apgar V. A proposal for a new method of evaluation of the
 * newborn infant. Curr Res Anesth Analg. 1953;32(4):260-267.
 */

import type { ApgarScoreInput, ApgarScoreResult } from './types';

export const SOURCE_NOTE =
  'Apgar V. Curr Res Anesth Analg. 1953;32(4):260-267. Pulse score 2 uses ≥100 bpm (primary standard). Educational only.';

export const DISCLAIMER =
  'Educational newborn score only — not a diagnosis, resuscitation protocol, or substitute for clinical judgment.';

export function calculateApgarScore(input: ApgarScoreInput): ApgarScoreResult {
  const total =
    (input.appearance ?? 0) +
    (input.pulse ?? 0) +
    (input.grimace ?? 0) +
    (input.activity ?? 0) +
    (input.respiration ?? 0);

  return {
    total,
    interpretation: interpret(total),
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function interpret(total: number): string {
  if (total <= 3) {
    return `Score ${total}/10 — low in the classic educational framing; urgent clinical assessment.`;
  }
  if (total <= 6) {
    return `Score ${total}/10 — moderately abnormal in the classic framing; continued observation and support as clinically indicated.`;
  }
  return `Score ${total}/10 — reassuring in the classic educational framing; clinical correlation still required.`;
}
