import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { buildChordTones, chordDisplayName } from '../chord/calculation';

export const FINDER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cf-how', label: 'How do I use the chord finder?' },
  {
    id: 'cf-identify',
    label: 'What chord am I playing? How do I identify chords?',
  },
  { id: 'cf-song', label: 'How do I find chords for a song?' },
  { id: 'cf-faq', label: 'FAQs' },
];

function ex(root: 'C' | 'A', type: Parameters<typeof buildChordTones>[1]) {
  return buildChordTones(root, type)
    .map((t) => t.note)
    .join(', ');
}

export const TRIAD_TABLE = [
  {
    chord: 'Major',
    quality: 'Happy/bright',
    formula: '1, 3, 5',
    example: ex('C', 'maj'),
  },
  {
    chord: 'Minor',
    quality: 'Softer/darker',
    formula: '1, b3, 5',
    example: ex('C', 'min'),
  },
  {
    chord: 'Augmented',
    quality: 'Tense',
    formula: '1, 3, #5',
    example: ex('C', 'aug'),
  },
  {
    chord: 'Diminished',
    quality: 'Tense',
    formula: '1, b3, b5',
    example: ex('C', 'dim'),
  },
] as const;

export const SEVENTH_TABLE = [
  {
    chord: 'Major 7',
    quality: 'Soft/rich',
    formula: '1, 3, 5, 7',
    example: ex('C', 'maj7'),
  },
  {
    chord: 'Dominant 7',
    quality: 'Bluesy/tension',
    formula: '1, 3, 5, b7',
    example: ex('C', 'dom7'),
  },
  {
    chord: 'Minor 7',
    quality: 'Soft',
    formula: '1, b3, 5, b7',
    example: ex('C', 'min7'),
  },
  {
    chord: 'Diminished 7',
    quality: 'Tense',
    formula: '1, b3, b5, bb7',
    example: ex('C', 'dim7'),
  },
  {
    chord: 'Half-diminished',
    quality: 'Tense',
    formula: '1, b3, b5, b7',
    example: ex('C', 'halfDim7'),
  },
] as const;

export const EXTENDED_TABLE = [
  { chord: 'Major 9', formula: '1, 3, 5, 7, 9', example: ex('C', 'maj9') },
  { chord: 'Minor 9', formula: '1, b3, 5, b7, 9', example: ex('C', 'min9') },
  { chord: 'Dominant 9', formula: '1, 3, 5, b7, 9', example: ex('C', 'dom9') },
  {
    chord: 'Major 11',
    formula: '1, 3, 5, 7, 9, 11',
    example: ex('C', 'maj11'),
  },
  {
    chord: 'Minor 11',
    formula: '1, b3, 5, b7, 9, 11',
    example: ex('C', 'min11'),
  },
  {
    chord: 'Dominant 11',
    formula: '1, 3, 5, b7, 9, 11',
    example: ex('C', 'dom11'),
  },
  {
    chord: 'Major 13',
    formula: '1, 3, 5, 7, 9, 11, 13',
    example: ex('C', 'maj13'),
  },
  {
    chord: 'Minor 13',
    formula: '1, b3, 5, b7, 9, 11, 13',
    example: ex('C', 'min13'),
  },
  {
    chord: 'Dominant 13',
    formula: '1, 3, 5, b7, 9, 11, 13',
    example: ex('C', 'dom13'),
  },
] as const;

export const INTERVAL_TABLE = [
  { name: 'Root', semitones: 0 },
  { name: 'Minor second', semitones: 1 },
  { name: 'Major second', semitones: 2 },
  { name: 'Minor third', semitones: 3 },
  { name: 'Major third', semitones: 4 },
  { name: 'Perfect fourth', semitones: 5 },
  { name: 'Tritone', semitones: 6 },
  { name: 'Perfect fifth', semitones: 7 },
  { name: 'Minor sixth', semitones: 8 },
  { name: 'Major sixth', semitones: 9 },
  { name: 'Minor seventh', semitones: 10 },
  { name: 'Major seventh', semitones: 11 },
] as const;

export const FINDER_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I name chords?',
    answer:
      'Name the root (the chord’s tonal center), then describe the quality from the intervals above that root—major/minor third, fifth alterations, sevenths, and extensions.',
  },
  {
    question: 'What notes are in an A minor chord?',
    answer: `A, C, E — formula 1, b3, 5 (${chordDisplayName('A', 'min')}).`,
  },
  {
    question: 'What notes are in a C major 7 chord?',
    answer: `C, E, G, B — formula 1, 3, 5, 7 (${chordDisplayName('C', 'maj7')}).`,
  },
  {
    question: 'How do I identify a seventh chord?',
    answer:
      'Find the triad first, then listen or look for a seventh above the root (major 7, minor/flat 7, or diminished 7). Adding that tone upgrades a triad to a seventh chord.',
  },
  {
    question: 'Can I identify chords without knowing the root note?',
    answer:
      'Yes. This finder tests each entered pitch class as a candidate root and ranks exact formula matches. Specifying a root only prioritizes interpretations on that root.',
  },
  {
    question: 'What is a chord inversion?',
    answer:
      'An inversion keeps the same pitch classes but changes which chord tone is lowest (bass). E–G–C is still C major, heard as first inversion when E is in the bass.',
  },
  {
    question: 'Can two different chord names contain the same notes?',
    answer:
      'Yes. Sets like C–E–G–A are both C6 and Am7. Enharmonic spellings (C♯ vs D♭) also label the same pitch class differently.',
  },
  {
    question: 'How many notes are needed to identify a chord?',
    answer:
      'Three distinct pitch classes are the usual minimum for triads. Two notes can still indicate a power chord (root + fifth). More tones often narrow the quality.',
  },
  {
    question: 'What is the difference between a chord finder and a chord calculator?',
    answer:
      'Chord Finder starts from notes and names possible chords. Chord Calculator starts from a root + type and spells the notes.',
  },
];
