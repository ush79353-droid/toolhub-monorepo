import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { getAccidentals } from './calculation';
import { findByFlats, findBySharps, majorKeys, minorKeys } from './data';
import { FLAT_ORDER, SHARP_ORDER } from './types';

export const KS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ks-what', label: 'What is a key signature?' },
  { id: 'ks-find', label: 'How to find key signatures' },
  { id: 'ks-circle', label: 'Key signatures and the circle of fifths' },
  { id: 'ks-major-minor', label: 'Major and minor key signatures' },
  { id: 'ks-accidentals', label: 'Sharps and flats explained' },
  { id: 'ks-examples', label: 'Key signature examples' },
  { id: 'ks-how', label: 'How to use our calculator' },
  { id: 'ks-faq', label: 'FAQs' },
];

export const MAJOR_TABLE = majorKeys().map((k) => ({
  key: k.label,
  sharps: k.sharps,
  flats: k.flats,
  relative: minorKeys().find((m) => m.id === k.relativeId)?.label ?? '',
  accidentals: getAccidentals(k.sharps, k.flats).join(', ') || '—',
}));

export const MINOR_TABLE = minorKeys().map((k) => ({
  key: k.label,
  sharps: k.sharps,
  flats: k.flats,
  relative: majorKeys().find((m) => m.id === k.relativeId)?.label ?? '',
  accidentals: getAccidentals(k.sharps, k.flats).join(', ') || '—',
}));

function keyForSharps(n: number): string {
  return findBySharps(n, 'major')?.label ?? '';
}

function keyForFlats(n: number): string {
  return findByFlats(n, 'major')?.label ?? '';
}

export const KS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a key signature?',
    answer:
      'A key signature is the set of sharps or flats written after the clef that applies to every matching pitch class for the duration of the piece (or until canceled). It encodes the major or natural-minor scale in force without marking every accidental individually.',
  },
  {
    question: 'What are the 7 sharps in music?',
    answer: `In order of appearance: ${SHARP_ORDER.join(', ')}.`,
  },
  {
    question: 'What are the 7 flats in music?',
    answer: `In order of appearance: ${FLAT_ORDER.join(', ')}.`,
  },
  {
    question: 'What key has no sharps or flats?',
    answer: 'C major and its relative A minor.',
  },
  {
    question: 'What key has one sharp?',
    answer: `${keyForSharps(1)} (relative E minor). Accidental: F♯.`,
  },
  {
    question: 'What key has two sharps?',
    answer: `${keyForSharps(2)} (relative B minor). Accidentals: F♯, C♯.`,
  },
  {
    question: 'What key has three sharps?',
    answer: `${keyForSharps(3)} (relative F♯ minor).`,
  },
  {
    question: 'What key has four sharps?',
    answer: `${keyForSharps(4)} (relative C♯ minor).`,
  },
  {
    question: 'What key has five sharps?',
    answer: `${keyForSharps(5)} (relative G♯ minor).`,
  },
  {
    question: 'What key has six sharps?',
    answer: `${keyForSharps(6)} (relative D♯ minor).`,
  },
  {
    question: 'What key has seven sharps?',
    answer: `${keyForSharps(7)} (relative A♯ minor).`,
  },
  {
    question: 'What key has one flat?',
    answer: `${keyForFlats(1)} (relative D minor). Accidental: B♭.`,
  },
  {
    question: 'What key has two flats?',
    answer: `${keyForFlats(2)} (relative G minor). Accidentals: B♭, E♭.`,
  },
  {
    question: 'What key has three flats?',
    answer: `${keyForFlats(3)} (relative C minor).`,
  },
  {
    question: 'What key has four flats?',
    answer: `${keyForFlats(4)} (relative F minor).`,
  },
  {
    question: 'What key has five flats?',
    answer: `${keyForFlats(5)} (relative B♭ minor).`,
  },
  {
    question: 'What key has six flats?',
    answer: `${keyForFlats(6)} (relative E♭ minor).`,
  },
  {
    question: 'What key has seven flats?',
    answer: `${keyForFlats(7)} (relative A♭ minor).`,
  },
  {
    question: 'What is a relative minor?',
    answer:
      'The relative minor shares the same key signature as its relative major and sits a minor third (three semitones) below that major tonic—for example, C major ↔ A minor.',
  },
  {
    question: 'What is a parallel minor?',
    answer:
      'The parallel minor shares the same tonic letter as the major key but uses the minor mode and a different signature—for example, C major (0) vs C minor (3 flats).',
  },
  {
    question: 'What is the difference between major and minor key signatures?',
    answer:
      'Major and natural-minor keys that are relatives share one signature. Parallel majors and minors share a tonic but usually differ in sharp/flat count. The mode (major vs minor) changes scale degrees 3, 6, and 7 relative to the parallel major.',
  },
  {
    question: 'What is the circle of fifths?',
    answer:
      'A circular map of keys ordered by perfect fifths. Moving clockwise adds sharps; counterclockwise adds flats. Each major key sits next to its relative minor. It is the standard way to see signature relationships at a glance.',
  },
];
