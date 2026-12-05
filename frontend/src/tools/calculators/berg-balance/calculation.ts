/**
 * Berg Balance Scale (BBS) — 14 items × 0–4 = total 0–56.
 *
 * Higher scores = better balance performance.
 * Common educational fall-risk bands (older-adult literature; not diagnostic):
 * - 41–56 low; 21–40 medium; 0–20 high
 *
 * Sources:
 * - Berg KO et al. Measuring balance in the elderly. Physiother Can. 1989 / related BBS publications.
 * - Shirley Ryan AbilityLab Rehabilitation Measures Database: Berg Balance Scale
 *   https://www.sralab.org/rehabilitation-measures/berg-balance-scale
 *
 * Educational functional-balance score only — not a fall-risk diagnosis.
 */

import type { BergInput, BergItem, BergResult, BergSelect } from './types';

export type BergOption = { value: BergSelect; label: string };

export const ITEMS: readonly BergItem[] = [
  'sitToStand',
  'standUnsupported',
  'sitUnsupported',
  'standToSit',
  'transfers',
  'standEyesClosed',
  'standFeetTogether',
  'reachForward',
  'pickObject',
  'lookBehind',
  'turn360',
  'alternateFoot',
  'tandemStance',
  'standOneLeg',
] as const;

export const ITEM_LABELS: Record<BergItem, string> = {
  sitToStand: '1. Sitting to standing',
  standUnsupported: '2. Standing unsupported',
  sitUnsupported:
    '3. Sitting with back unsupported but feet supported on floor or stool',
  standToSit: '4. Standing to sitting',
  transfers: '5. Transfers',
  standEyesClosed: '6. Standing unsupported with eyes closed',
  standFeetTogether: '7. Standing unsupported with feet together',
  reachForward: '8. Reaching forward with outstretched arm while standing',
  pickObject: '9. Pick up object from the floor from a standing position',
  lookBehind:
    '10. Turning to look behind over left and right shoulders while standing',
  turn360: '11. Turn 360 degrees',
  alternateFoot:
    '12. Place alternate foot on step or stool while standing unsupported',
  tandemStance: '13. Standing unsupported one foot in front',
  standOneLeg: '14. Standing on one leg',
};

const S = (value: BergSelect, label: string): BergOption => ({ value, label });

export const ITEM_OPTIONS: Record<BergItem, BergOption[]> = {
  sitToStand: [
    S('', 'Select'),
    S('4', '4 — Able to stand without using hands and stabilize independently'),
    S('3', '3 — Able to stand independently using hands'),
    S('2', '2 — Able to stand using hands after several tries'),
    S('1', '1 — Needs minimal aid to stand or stabilize'),
    S('0', '0 — Needs moderate or maximal assist to stand'),
  ],
  standUnsupported: [
    S('', 'Select'),
    S('4', '4 — Able to stand safely for 2 minutes'),
    S('3', '3 — Able to stand 2 minutes with supervision'),
    S('2', '2 — Able to stand 30 seconds unsupported'),
    S('1', '1 — Needs several tries to stand 30 seconds unsupported'),
    S('0', '0 — Unable to stand 30 seconds unassisted'),
  ],
  sitUnsupported: [
    S('', 'Select'),
    S('4', '4 — Able to sit safely and securely for 2 minutes'),
    S('3', '3 — Able to sit 2 minutes under supervision'),
    S('2', '2 — Able to sit 30 seconds'),
    S('1', '1 — Able to sit 10 seconds'),
    S('0', '0 — Unable to sit without support for 10 seconds'),
  ],
  standToSit: [
    S('', 'Select'),
    S('4', '4 — Sits safely with minimal use of hands'),
    S('3', '3 — Controls descent using hands'),
    S('2', '2 — Uses back of legs against chair to control descent'),
    S('1', '1 — Sits independently but has uncontrolled descent'),
    S('0', '0 — Needs assist to sit'),
  ],
  transfers: [
    S('', 'Select'),
    S('4', '4 — Able to transfer safely with minor use of hands'),
    S('3', '3 — Able to transfer safely with definite need of hands'),
    S('2', '2 — Able to transfer with verbal cueing and/or supervision'),
    S('1', '1 — Needs one person to assist'),
    S('0', '0 — Needs two people to assist or supervise to be safe'),
  ],
  standEyesClosed: [
    S('', 'Select'),
    S('4', '4 — Able to stand 10 seconds safely'),
    S('3', '3 — Able to stand 10 seconds with supervision'),
    S('2', '2 — Able to stand 3 seconds'),
    S('1', '1 — Unable to keep eyes closed 3 seconds but stays steady'),
    S('0', '0 — Needs help to keep from falling'),
  ],
  standFeetTogether: [
    S('', 'Select'),
    S('4', '4 — Able to place feet together independently and stand 1 minute safely'),
    S('3', '3 — Able to place feet together independently and stand 1 minute with supervision'),
    S('2', '2 — Able to place feet together independently but unable to hold for 30 seconds'),
    S('1', '1 — Needs help to attain position but able to stand 15 seconds with feet together'),
    S('0', '0 — Needs help to attain position and unable to hold for 15 seconds'),
  ],
  reachForward: [
    S('', 'Select'),
    S('4', '4 — Can reach forward confidently >25 cm (10 inches)'),
    S('3', '3 — Can reach forward >12 cm (5 inches) safely'),
    S('2', '2 — Can reach forward >5 cm (2 inches) safely'),
    S('1', '1 — Reaches forward but needs supervision'),
    S('0', '0 — Loses balance while trying / needs external support'),
  ],
  pickObject: [
    S('', 'Select'),
    S('4', '4 — Able to pick up object safely and easily'),
    S('3', '3 — Able to pick up object but needs supervision'),
    S('2', '2 — Unable to pick up but reaches 2–5 cm (1–2 inches) from object and keeps balance'),
    S('1', '1 — Unable to pick up and needs supervision while trying'),
    S('0', '0 — Unable to try / needs assist to keep from falling'),
  ],
  lookBehind: [
    S('', 'Select'),
    S('4', '4 — Looks behind from both sides with good weight shift'),
    S('3', '3 — Looks behind one side only; other side shows less weight shift'),
    S('2', '2 — Turns sideways only but maintains balance'),
    S('1', '1 — Needs supervision when turning'),
    S('0', '0 — Needs assist to keep from falling'),
  ],
  turn360: [
    S('', 'Select'),
    S('4', '4 — Able to turn 360° safely in ≤4 seconds each way'),
    S('3', '3 — Able to turn 360° safely one side only in ≤4 seconds'),
    S('2', '2 — Able to turn 360° safely but slowly'),
    S('1', '1 — Needs close supervision or verbal cueing'),
    S('0', '0 — Needs assistance while turning'),
  ],
  alternateFoot: [
    S('', 'Select'),
    S('4', '4 — Able to stand independently and safely and complete 8 steps in ≤20 seconds'),
    S('3', '3 — Able to stand independently and complete 8 steps in >20 seconds'),
    S('2', '2 — Able to complete 4 steps without aid with supervision'),
    S('1', '1 — Able to complete >2 steps needing minimal assist'),
    S('0', '0 — Needs assistance to keep from falling / unable to try'),
  ],
  tandemStance: [
    S('', 'Select'),
    S('4', '4 — Able to place foot tandem independently and hold 30 seconds'),
    S('3', '3 — Able to place foot ahead of other independently and hold 30 seconds'),
    S('2', '2 — Able to take small step independently and hold 30 seconds'),
    S('1', '1 — Needs help to step but can hold 15 seconds'),
    S('0', '0 — Loses balance while stepping or standing'),
  ],
  standOneLeg: [
    S('', 'Select'),
    S('4', '4 — Able to lift leg independently and hold >10 seconds'),
    S('3', '3 — Able to lift leg independently and hold 5–10 seconds'),
    S('2', '2 — Able to lift leg independently and hold ≥3 seconds'),
    S('1', '1 — Tries to lift leg; unable to hold 3 seconds but remains standing independently'),
    S('0', '0 — Unable to try or needs assist to prevent fall'),
  ],
};

export function parseItem(value: BergSelect): number | null {
  if (value === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > 4) return null;
  return n;
}

export function calculateBerg(scores: number[]): BergResult {
  const total = scores.reduce((a, b) => a + b, 0);
  let band: BergResult['band'];
  let bandLabel: string;
  if (total >= 41) {
    band = 'low';
    bandLabel = '41–56 — commonly discussed as low fall risk (educational)';
  } else if (total >= 21) {
    band = 'medium';
    bandLabel = '21–40 — commonly discussed as medium fall risk (educational)';
  } else {
    band = 'high';
    bandLabel = '0–20 — commonly discussed as high fall risk (educational)';
  }

  return {
    total,
    band,
    bandLabel,
    disclaimer:
      'Berg Balance Scale (0–56) is an educational functional-balance score. Fall-risk bands vary by population and setting and do not diagnose fall risk or authorize clinical decisions alone. Demonstrate each task and use item help before scoring.',
  };
}

export function calculateBergFromInput(input: BergInput): BergResult | null {
  const scores: number[] = [];
  for (const key of ITEMS) {
    const n = parseItem(input[key]);
    if (n === null) return null;
    scores.push(n);
  }
  return calculateBerg(scores);
}
