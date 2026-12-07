/**
 * Configurable voice-classification reference ranges (scientific pitch / MIDI).
 * Editable without touching the matching engine.
 */

export type VoiceGroup = 'female' | 'male';

export type VoiceTypeId =
  | 'soprano'
  | 'mezzo-soprano'
  | 'contralto'
  | 'countertenor'
  | 'tenor'
  | 'baritone'
  | 'bass';

export interface VoiceTypeDef {
  id: VoiceTypeId;
  name: string;
  group: VoiceGroup;
  /** Reference lowest note label (display). */
  lowLabel: string;
  highLabel: string;
  lowMidi: number;
  highMidi: number;
  description: string;
  color: string;
  /** Chart row order (bass → soprano). */
  chartOrder: number;
}

/**
 * Typical textbook approximate ranges (comfortable tessitura spans vary).
 * Overlaps are intentional.
 */
export const DEFAULT_VOICE_TYPES: readonly VoiceTypeDef[] = [
  {
    id: 'bass',
    name: 'Bass',
    group: 'male',
    lowLabel: 'E2',
    highLabel: 'E4',
    lowMidi: 40,
    highMidi: 64,
    description: 'Lowest common male classification.',
    color: '#ef4444',
    chartOrder: 0,
  },
  {
    id: 'baritone',
    name: 'Baritone',
    group: 'male',
    lowLabel: 'A2',
    highLabel: 'A4',
    lowMidi: 45,
    highMidi: 69,
    description: 'Middle male voice classification.',
    color: '#f97316',
    chartOrder: 1,
  },
  {
    id: 'tenor',
    name: 'Tenor',
    group: 'male',
    lowLabel: 'C3',
    highLabel: 'C5',
    lowMidi: 48,
    highMidi: 72,
    description: 'Higher male voice classification.',
    color: '#eab308',
    chartOrder: 2,
  },
  {
    id: 'countertenor',
    name: 'Countertenor',
    group: 'male',
    lowLabel: 'G3',
    highLabel: 'D5',
    lowMidi: 55,
    highMidi: 74,
    description: 'High male singing voice, often falsetto/head register.',
    color: '#84cc16',
    chartOrder: 3,
  },
  {
    id: 'contralto',
    name: 'Contralto',
    group: 'female',
    lowLabel: 'F3',
    highLabel: 'F5',
    lowMidi: 53,
    highMidi: 77,
    description: 'Lower female voice classification (alto).',
    color: '#22c55e',
    chartOrder: 4,
  },
  {
    id: 'mezzo-soprano',
    name: 'Mezzo-soprano',
    group: 'female',
    lowLabel: 'A3',
    highLabel: 'A5',
    lowMidi: 57,
    highMidi: 81,
    description: 'Middle female voice classification.',
    color: '#3b82f6',
    chartOrder: 5,
  },
  {
    id: 'soprano',
    name: 'Soprano',
    group: 'female',
    lowLabel: 'C4',
    highLabel: 'C6',
    lowMidi: 60,
    highMidi: 84,
    description: 'Highest common female classification.',
    color: '#a855f7',
    chartOrder: 6,
  },
];
