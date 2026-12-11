/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 BPM in 4/4 with quarter-note pulse',
  inputs: {
    bpm: 120,
    timeSignature: '4/4' as const,
    beatUnit: 'quarter' as const,
  },
  outputs: {
    bpm: 120,
    beatDurationSeconds: 0.5,
    beatDurationMs: 500,
    barDurationSeconds: 2,
    barDurationMs: 2000,
    tempoLabel: 'Allegro (approx.)',
    quarterNoteMs: 500,
  },
  prose:
    'At 120 BPM with a quarter-note beat in 4/4, each beat lasts 500 ms (0.5 s), each bar lasts 2000 ms (2 s), and the tempo is Allegro (approx.).',
} as const;
