/**
 * Original Aldrete postanesthetic recovery score (1970 color-based form).
 * Five categories × 0–2 points → total 0–10.
 *
 * Do NOT use the later SpO2-modified Aldrete substitution here.
 *
 * Sources:
 * - Aldrete JA, Kroulik D. A Postanesthetic Recovery Score. Anesth Analg. 1970.
 * - NCBI Bookshelf NBK594237 (PACU discharge scoring overview)
 *
 * Educational recovery assessment only — does not independently authorize discharge.
 */

import type {
  AldreteCategory,
  AldreteInput,
  AldreteResult,
  AldreteSelect,
} from './types';

export type AldreteOption = {
  value: AldreteSelect;
  label: string;
  points: number | null;
};

export const CATEGORY_OPTIONS: Record<AldreteCategory, AldreteOption[]> = {
  consciousness: [
    { value: '', label: 'Select', points: null },
    { value: '2', label: '2 — Fully awake', points: 2 },
    { value: '1', label: '1 — Arousable', points: 1 },
    { value: '0', label: '0 — Not responding', points: 0 },
  ],
  mobility: [
    { value: '', label: 'Select', points: null },
    {
      value: '2',
      label: '2 — Able to move four extremities on command',
      points: 2,
    },
    {
      value: '1',
      label: '1 — Able to move two extremities on command',
      points: 1,
    },
    { value: '0', label: '0 — Unable to move extremities', points: 0 },
  ],
  respiration: [
    { value: '', label: 'Select', points: null },
    {
      value: '2',
      label: '2 — Normal deep breathing / cough',
      points: 2,
    },
    {
      value: '1',
      label: '1 — Limited breathing or dyspnea',
      points: 1,
    },
    { value: '0', label: '0 — Apnea', points: 0 },
  ],
  circulation: [
    { value: '', label: 'Select', points: null },
    {
      value: '2',
      label: '2 — BP within ±20% of pre-anesthetic level',
      points: 2,
    },
    {
      value: '1',
      label: '1 — BP deviation 20–49% from pre-anesthetic',
      points: 1,
    },
    {
      value: '0',
      label: '0 — BP deviation ≥50% from pre-anesthetic',
      points: 0,
    },
  ],
  color: [
    { value: '', label: 'Select', points: null },
    { value: '2', label: '2 — Normal', points: 2 },
    {
      value: '1',
      label: '1 — Pale, dusky, blotchy, or jaundiced',
      points: 1,
    },
    { value: '0', label: '0 — Cyanotic', points: 0 },
  ],
};

export const CATEGORY_LABELS: Record<AldreteCategory, string> = {
  consciousness: 'Consciousness',
  mobility: 'Mobility (activity)',
  respiration: 'Breathing (respiration)',
  circulation: 'Circulation',
  color: 'Color',
};

export const CATEGORIES: readonly AldreteCategory[] = [
  'consciousness',
  'mobility',
  'respiration',
  'circulation',
  'color',
] as const;

export function pointsFromSelect(value: AldreteSelect): number | null {
  if (value === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > 2) return null;
  return n;
}

export function calculateAldreteScore(input: AldreteInput): AldreteResult | null {
  const breakdown = {} as Record<AldreteCategory, number>;
  let total = 0;

  for (const key of CATEGORIES) {
    const pts = pointsFromSelect(input[key]);
    if (pts === null) return null;
    breakdown[key] = pts;
    total += pts;
  }

  const ready = total >= 9;
  return {
    total,
    band: ready ? 'ready' : 'observe',
    bandLabel: ready
      ? 'Score 9–10 — often used as a PACU readiness threshold (institutional protocols vary)'
      : 'Score ≤8 — commonly prompts continued close observation (institutional protocols vary)',
    breakdown,
    disclaimer:
      'Original Aldrete 1970 color-based recovery score (not SpO₂-modified). Educational assessment only — it does not independently authorize discharge from PACU or any care setting.',
  };
}
