import type { ChordToneFormula, ChordTypeDef, ChordTypeId } from './types';

function t(
  degree: string,
  semitones: number,
  degreeNumber: number,
  alteration: number,
  intervalName: string
): ChordToneFormula {
  return { degree, semitones, degreeNumber, alteration, intervalName };
}

const R = t('1', 0, 1, 0, 'Root');
const M2 = t('2', 2, 2, 0, 'Major Second');
const M3 = t('3', 4, 3, 0, 'Major Third');
const m3 = t('b3', 3, 3, -1, 'Minor Third');
const P4 = t('4', 5, 4, 0, 'Perfect Fourth');
const P5 = t('5', 7, 5, 0, 'Perfect Fifth');
const d5 = t('b5', 6, 5, -1, 'Diminished Fifth');
const A5 = t('#5', 8, 5, 1, 'Augmented Fifth');
const M6 = t('6', 9, 6, 0, 'Major Sixth');
const M7 = t('7', 11, 7, 0, 'Major Seventh');
const m7 = t('b7', 10, 7, -1, 'Minor Seventh');
const d7 = t('bb7', 9, 7, -2, 'Diminished Seventh');
const M9 = t('9', 14, 9, 0, 'Major Ninth');
const P11 = t('11', 17, 11, 0, 'Perfect Eleventh');
const M13 = t('13', 21, 13, 0, 'Major Thirteenth');

export const CHORD_TYPES: readonly ChordTypeDef[] = [
  {
    id: 'maj',
    label: 'Major triad',
    shortName: 'Major',
    group: 'Triads',
    tones: [R, M3, P5],
  },
  {
    id: 'min',
    label: 'Minor triad',
    shortName: 'Minor',
    group: 'Triads',
    tones: [R, m3, P5],
  },
  {
    id: 'dim',
    label: 'Diminished triad',
    shortName: 'Diminished',
    group: 'Triads',
    tones: [R, m3, d5],
  },
  {
    id: 'aug',
    label: 'Augmented triad',
    shortName: 'Augmented',
    group: 'Triads',
    tones: [R, M3, A5],
  },
  {
    id: 'sus2',
    label: 'Suspended second (sus2)',
    shortName: 'sus2',
    group: 'Triads',
    tones: [R, M2, P5],
  },
  {
    id: 'sus4',
    label: 'Suspended fourth (sus4)',
    shortName: 'sus4',
    group: 'Triads',
    tones: [R, P4, P5],
  },
  {
    id: 'maj7',
    label: 'Major seventh',
    shortName: 'maj7',
    group: 'Sevenths',
    tones: [R, M3, P5, M7],
  },
  {
    id: 'min7',
    label: 'Minor seventh',
    shortName: 'min7',
    group: 'Sevenths',
    tones: [R, m3, P5, m7],
  },
  {
    id: 'dom7',
    label: 'Dominant seventh',
    shortName: '7',
    group: 'Sevenths',
    tones: [R, M3, P5, m7],
  },
  {
    id: 'minMaj7',
    label: 'Minor-major seventh',
    shortName: 'min(maj7)',
    group: 'Sevenths',
    tones: [R, m3, P5, M7],
  },
  {
    id: 'halfDim7',
    label: 'Half-diminished seventh',
    shortName: 'ø7',
    group: 'Sevenths',
    tones: [R, m3, d5, m7],
  },
  {
    id: 'dim7',
    label: 'Diminished seventh',
    shortName: 'dim7',
    group: 'Sevenths',
    tones: [R, m3, d5, d7],
  },
  {
    id: 'augMaj7',
    label: 'Augmented major seventh',
    shortName: 'aug(maj7)',
    group: 'Sevenths',
    tones: [R, M3, A5, M7],
  },
  {
    id: 'aug7',
    label: 'Augmented seventh',
    shortName: 'aug7',
    group: 'Sevenths',
    tones: [R, M3, A5, m7],
  },
  {
    id: 'maj6',
    label: 'Major sixth',
    shortName: '6',
    group: 'Sixths',
    tones: [R, M3, P5, M6],
  },
  {
    id: 'min6',
    label: 'Minor sixth',
    shortName: 'min6',
    group: 'Sixths',
    tones: [R, m3, P5, M6],
  },
  {
    id: 'maj9',
    label: 'Major ninth',
    shortName: 'maj9',
    group: 'Extended',
    tones: [R, M3, P5, M7, M9],
  },
  {
    id: 'min9',
    label: 'Minor ninth',
    shortName: 'min9',
    group: 'Extended',
    tones: [R, m3, P5, m7, M9],
  },
  {
    id: 'dom9',
    label: 'Dominant ninth',
    shortName: '9',
    group: 'Extended',
    tones: [R, M3, P5, m7, M9],
  },
  {
    id: 'maj11',
    label: 'Major eleventh',
    shortName: 'maj11',
    group: 'Extended',
    tones: [R, M3, P5, M7, M9, P11],
  },
  {
    id: 'min11',
    label: 'Minor eleventh',
    shortName: 'min11',
    group: 'Extended',
    tones: [R, m3, P5, m7, M9, P11],
  },
  {
    id: 'dom11',
    label: 'Dominant eleventh',
    shortName: '11',
    group: 'Extended',
    tones: [R, M3, P5, m7, M9, P11],
  },
  {
    id: 'maj13',
    label: 'Major thirteenth',
    shortName: 'maj13',
    group: 'Extended',
    tones: [R, M3, P5, M7, M9, P11, M13],
  },
  {
    id: 'min13',
    label: 'Minor thirteenth',
    shortName: 'min13',
    group: 'Extended',
    tones: [R, m3, P5, m7, M9, P11, M13],
  },
  {
    id: 'dom13',
    label: 'Dominant thirteenth',
    shortName: '13',
    group: 'Extended',
    tones: [R, M3, P5, m7, M9, P11, M13],
  },
  {
    id: 'add9',
    label: 'Add9',
    shortName: 'add9',
    group: 'Other',
    tones: [R, M3, P5, M9],
  },
  {
    id: 'minAdd9',
    label: 'Minor add9',
    shortName: 'min(add9)',
    group: 'Other',
    tones: [R, m3, P5, M9],
  },
  {
    id: 'sixNine',
    label: '6/9',
    shortName: '6/9',
    group: 'Other',
    tones: [R, M3, P5, M6, M9],
  },
  {
    id: 'power',
    label: 'Power chord (5)',
    shortName: '5',
    group: 'Other',
    tones: [R, P5],
  },
  {
    id: 'sus7',
    label: 'Suspended seventh',
    shortName: '7sus4',
    group: 'Other',
    tones: [R, P4, P5, m7],
  },
];

export const CHORD_TYPE_BY_ID: ReadonlyMap<ChordTypeId, ChordTypeDef> = new Map(
  CHORD_TYPES.map((c) => [c.id, c])
);

export function getChordType(id: ChordTypeId): ChordTypeDef {
  const def = CHORD_TYPE_BY_ID.get(id);
  if (!def) throw new Error(`Unknown chord type: ${id}`);
  return def;
}
