/**
 * NIH Stroke Scale (NIHSS) — official item caps.
 * Fully assessable max = 42. Untestable (UN/9) limb, ataxia, or dysarthria
 * items are recorded but excluded from the numeric total (NIHSS convention).
 *
 * Interpretation bands (common educational):
 * 0 none; 1–4 minor; 5–15 moderate; 16–20 moderate–severe; 21–42 severe.
 */

import type { NihssInput, NihssResult } from './types';

export const SOURCE_NOTE =
  'NIH Stroke Scale items and caps per the NIHSS instrument. UN/amputation scores excluded from the summed total.';

export const DISCLAIMER =
  'Educational stroke-severity scoring. Not a substitute for a trained NIHSS examination or acute stroke pathway.';

export type NihssOption = { value: string; label: string; points: number | null };

export const ITEM_OPTIONS: Record<keyof NihssInput, NihssOption[]> = {
  loc1a: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Alert; keenly responsive', points: 0 },
    { value: '1', label: '1 — Not alert; arousable by minor stimulation', points: 1 },
    { value: '2', label: '2 — Not alert; requires repeated stimulation', points: 2 },
    { value: '3', label: '3 — Responds only with reflex / unresponsive', points: 3 },
  ],
  loc1b: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Answers both month and age correctly', points: 0 },
    { value: '1', label: '1 — Answers one correctly', points: 1 },
    { value: '2', label: '2 — Answers neither correctly', points: 2 },
  ],
  loc1c: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Performs both tasks correctly', points: 0 },
    { value: '1', label: '1 — Performs one task correctly', points: 1 },
    { value: '2', label: '2 — Performs neither task correctly', points: 2 },
  ],
  gaze: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Normal', points: 0 },
    { value: '1', label: '1 — Partial gaze palsy', points: 1 },
    { value: '2', label: '2 — Forced deviation / total gaze paresis', points: 2 },
  ],
  visual: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No visual loss', points: 0 },
    { value: '1', label: '1 — Partial hemianopia', points: 1 },
    { value: '2', label: '2 — Complete hemianopia', points: 2 },
    { value: '3', label: '3 — Bilateral hemianopia / blind', points: 3 },
  ],
  facial: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Normal symmetrical movements', points: 0 },
    { value: '1', label: '1 — Minor paralysis', points: 1 },
    { value: '2', label: '2 — Partial paralysis', points: 2 },
    { value: '3', label: '3 — Complete paralysis', points: 3 },
  ],
  armLeft: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No drift', points: 0 },
    { value: '1', label: '1 — Drift', points: 1 },
    { value: '2', label: '2 — Some effort against gravity', points: 2 },
    { value: '3', label: '3 — No effort against gravity', points: 3 },
    { value: '4', label: '4 — No movement', points: 4 },
    { value: 'UN', label: 'UN — Amputation / joint fusion (excluded)', points: null },
  ],
  armRight: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No drift', points: 0 },
    { value: '1', label: '1 — Drift', points: 1 },
    { value: '2', label: '2 — Some effort against gravity', points: 2 },
    { value: '3', label: '3 — No effort against gravity', points: 3 },
    { value: '4', label: '4 — No movement', points: 4 },
    { value: 'UN', label: 'UN — Amputation / joint fusion (excluded)', points: null },
  ],
  legLeft: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No drift', points: 0 },
    { value: '1', label: '1 — Drift', points: 1 },
    { value: '2', label: '2 — Some effort against gravity', points: 2 },
    { value: '3', label: '3 — No effort against gravity', points: 3 },
    { value: '4', label: '4 — No movement', points: 4 },
    { value: 'UN', label: 'UN — Amputation / joint fusion (excluded)', points: null },
  ],
  legRight: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No drift', points: 0 },
    { value: '1', label: '1 — Drift', points: 1 },
    { value: '2', label: '2 — Some effort against gravity', points: 2 },
    { value: '3', label: '3 — No effort against gravity', points: 3 },
    { value: '4', label: '4 — No movement', points: 4 },
    { value: 'UN', label: 'UN — Amputation / joint fusion (excluded)', points: null },
  ],
  ataxia: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Absent', points: 0 },
    { value: '1', label: '1 — Present in one limb', points: 1 },
    { value: '2', label: '2 — Present in two limbs', points: 2 },
    { value: 'UN', label: 'UN — Amputation / joint fusion (excluded)', points: null },
  ],
  sensory: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Normal; no sensory loss', points: 0 },
    { value: '1', label: '1 — Mild-to-moderate sensory loss', points: 1 },
    { value: '2', label: '2 — Severe or total sensory loss', points: 2 },
  ],
  language: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No aphasia; normal', points: 0 },
    { value: '1', label: '1 — Mild-to-moderate aphasia', points: 1 },
    { value: '2', label: '2 — Severe aphasia', points: 2 },
    { value: '3', label: '3 — Mute / global aphasia', points: 3 },
  ],
  dysarthria: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — Normal', points: 0 },
    { value: '1', label: '1 — Mild-to-moderate dysarthria', points: 1 },
    { value: '2', label: '2 — Severe dysarthria', points: 2 },
    { value: 'UN', label: 'UN — Intubated / other barrier (excluded)', points: null },
  ],
  extinction: [
    { value: '', label: 'Select', points: null },
    { value: '0', label: '0 — No abnormality', points: 0 },
    { value: '1', label: '1 — Visual, tactile, auditory, spatial, or personal inattention', points: 1 },
    { value: '2', label: '2 — Profound hemi-inattention / extinction to more than one modality', points: 2 },
  ],
};

export const ITEM_KEYS = Object.keys(ITEM_OPTIONS) as (keyof NihssInput)[];

export function interpretNihss(total: number): string {
  if (total === 0) return 'No stroke symptoms (0)';
  if (total <= 4) return 'Minor stroke (1–4)';
  if (total <= 15) return 'Moderate stroke (5–15)';
  if (total <= 20) return 'Moderate to severe stroke (16–20)';
  return 'Severe stroke (21–42)';
}

export function pointsFor(
  key: keyof NihssInput,
  value: string,
): number | null | 'missing' {
  if (value === '') return 'missing';
  const opt = ITEM_OPTIONS[key].find((o) => o.value === value);
  if (!opt) return 'missing';
  return opt.points;
}

export function calculateNihss(input: NihssInput): NihssResult | null {
  let total = 0;
  for (const key of ITEM_KEYS) {
    const p = pointsFor(key, input[key]);
    if (p === 'missing') return null;
    if (p == null) continue; // UN excluded
    total += p;
  }
  return {
    total,
    bandLabel: interpretNihss(total),
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
