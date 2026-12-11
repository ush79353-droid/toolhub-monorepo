/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hall preset at 120 BPM',
  inputs: {
    bpm: '120',
    timeSignature: '4/4' as const,
    noteLength: 'quarter' as const,
    preset: 'hall' as const,
    preDelayMode: 'note' as const,
    preDelayNote: 'sixteenth' as const,
    preDelayMs: '',
    decayMode: 'note' as const,
    decayNote: 'whole' as const,
    decayMs: '',
    parsed: {
      bpm: 120,
      preDelayManualMs: 0,
      decayManualMs: 0,
    },
  },
  outputs: {
    bpm: 120,
    noteDurationMs: 500,
    noteDurationLabel: '500 ms',
    preDelayMs: 125,
    preDelayLabel: '125 ms',
    decayMs: 2000,
    decayLabel: '2000 ms',
    totalMs: 2125,
    totalLabel: '2125 ms',
    presetLabel: 'Hall',
  },
  prose:
    'At 120 BPM with the Hall preset, a sixteenth-note pre-delay is 125 ms and a whole-note decay is 2000 ms, for 2125 ms total effect timing.',
} as const;
