/**
 * Beighton score for joint hypermobility (0–9).
 *
 * Nine binary maneuvers (1 point each when positive):
 * - Forward flexion: palms flat on floor, knees straight
 * - Little-finger passive dorsiflexion &gt; 90° (L/R)
 * - Thumb apposition to forearm (L/R)
 * - Elbow hyperextension &gt; 10° (L/R)
 * - Knee hyperextension &gt; 10° (L/R)
 *
 * Source: Beighton P, Solomon L, Soskolne CL. Articular mobility in an African
 * population. Ann Rheum Dis. 1973;32(5):413-418. (classic Beighton scoring)
 *
 * GJH cut-offs vary by age and criteria set; this tool does not diagnose
 * hypermobility syndrome or hEDS.
 */

import type {
  BeightonAnswer,
  BeightonInput,
  BeightonManeuver,
  BeightonResult,
} from './types';

export const MANEUVERS: readonly BeightonManeuver[] = [
  'spine',
  'pinkyLeft',
  'pinkyRight',
  'thumbLeft',
  'thumbRight',
  'elbowLeft',
  'elbowRight',
  'kneeLeft',
  'kneeRight',
] as const;

export const MANEUVER_LABELS: Record<BeightonManeuver, string> = {
  spine: 'Palms flat on the floor with knees straight',
  pinkyLeft: 'Left little finger bends back beyond 90°',
  pinkyRight: 'Right little finger bends back beyond 90°',
  thumbLeft: 'Left thumb touches the forearm',
  thumbRight: 'Right thumb touches the forearm',
  elbowLeft: 'Left elbow hyperextension beyond 10°',
  elbowRight: 'Right elbow hyperextension beyond 10°',
  kneeLeft: 'Left knee hyperextension beyond 10°',
  kneeRight: 'Right knee hyperextension beyond 10°',
};

export const ANSWER_OPTIONS: { value: BeightonAnswer; label: string }[] = [
  { value: '', label: 'Select' },
  { value: 'yes', label: 'Yes (1 point)' },
  { value: 'no', label: 'No (0 points)' },
];

export function pointsFromAnswer(answer: BeightonAnswer): number | null {
  if (answer === '') return null;
  if (answer === 'yes') return 1;
  if (answer === 'no') return 0;
  return null;
}

export function calculateBeighton(input: BeightonInput): BeightonResult | null {
  let total = 0;
  for (const key of MANEUVERS) {
    const pts = pointsFromAnswer(input[key]);
    if (pts === null) return null;
    total += pts;
  }

  return {
    total,
    positives: total,
    bandLabel:
      total >= 4
        ? '≥4 — often discussed as suggesting generalized joint hypermobility in adults (age and criteria vary)'
        : '<4 — below a commonly cited adult screening cut-off (age and criteria vary)',
    disclaimer:
      'Beighton score (0–9) is an educational joint-mobility screen. Thresholds for generalized joint hypermobility depend on age and the clinical criteria used. This calculator does not diagnose hypermobility spectrum disorder or Ehlers–Danlos syndromes.',
  };
}
