import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { calculateInterval } from './calculation';

export const MI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mi-what', label: 'What is an interval in music?' },
  { id: 'mi-octave', label: 'What is an octave?' },
  { id: 'mi-accidentals', label: 'Accidentals in music' },
  { id: 'mi-chart', label: 'Musical intervals chart' },
  { id: 'mi-how', label: 'How to use the music interval calculator' },
  { id: 'mi-pitches', label: 'Determine an interval between two pitches' },
  { id: 'mi-notes', label: 'Determine an interval between two notes' },
  { id: 'mi-from-c', label: 'How to get from C — examples' },
  { id: 'mi-faq', label: 'FAQs' },
];

export const INTERVAL_CHART: readonly {
  name: string;
  semitones: number;
  example: string;
}[] = [
  { name: 'Perfect unison', semitones: 0, example: 'C → C' },
  { name: 'Minor second', semitones: 1, example: 'C → D♭' },
  { name: 'Major second', semitones: 2, example: 'C → D' },
  { name: 'Minor third', semitones: 3, example: 'C → E♭' },
  { name: 'Major third', semitones: 4, example: 'C → E' },
  { name: 'Perfect fourth', semitones: 5, example: 'C → F' },
  { name: 'Tritone (A4 / d5)', semitones: 6, example: 'C → F♯ / C → G♭' },
  { name: 'Perfect fifth', semitones: 7, example: 'C → G' },
  { name: 'Minor sixth', semitones: 8, example: 'C → A♭' },
  { name: 'Major sixth', semitones: 9, example: 'C → A' },
  { name: 'Minor seventh', semitones: 10, example: 'C → B♭' },
  { name: 'Major seventh', semitones: 11, example: 'C → B' },
  { name: 'Perfect octave', semitones: 12, example: 'C4 → C5' },
];

const fromC = [
  { id: 'C' as const, oct: 4, label: 'C' },
  { id: 'C#' as const, oct: 4, label: 'C♯' },
  { id: 'Db' as const, oct: 4, label: 'D♭' },
  { id: 'D' as const, oct: 4, label: 'D' },
  { id: 'Eb' as const, oct: 4, label: 'E♭' },
  { id: 'E' as const, oct: 4, label: 'E' },
  { id: 'F' as const, oct: 4, label: 'F' },
  { id: 'F#' as const, oct: 4, label: 'F♯' },
  { id: 'Gb' as const, oct: 4, label: 'G♭' },
  { id: 'G' as const, oct: 4, label: 'G' },
  { id: 'Ab' as const, oct: 4, label: 'A♭' },
  { id: 'A' as const, oct: 4, label: 'A' },
  { id: 'Bb' as const, oct: 4, label: 'B♭' },
  { id: 'B' as const, oct: 4, label: 'B' },
  { id: 'C' as const, oct: 5, label: 'C5' },
];

export const FROM_C_EXAMPLES = fromC.map((t) => {
  const r = calculateInterval({
    firstNote: 'C',
    secondNote: t.id,
    firstOctave: 4,
    secondOctave: t.oct,
    direction: 'ascending',
  });
  return {
    target: t.label,
    name: r.intervalName,
    semitones: r.semitones,
  };
});

export const MI_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the 12 intervals in music?',
    answer:
      'Within one octave the common chromatic set runs unison through major seventh (0–11 semitones), plus the octave at 12. Names depend on spelling as well as semitone count.',
  },
  {
    question: 'What is a musical interval?',
    answer:
      'The relationship between two pitches, described by a diatonic number (second, fifth, …) and a quality (major, minor, perfect, augmented, diminished).',
  },
  {
    question: 'What is the difference between a major and minor interval?',
    answer:
      'For seconds, thirds, sixths, and sevenths, the major form matches the major-scale prototype; the minor form is one semitone smaller.',
  },
  {
    question: 'What is a perfect interval?',
    answer:
      'Unisons, fourths, fifths, and octaves use perfect (not major/minor) quality when they match the diatonic prototype.',
  },
  {
    question: 'How many semitones are in a perfect fifth?',
    answer: 'Seven semitones (for example C to G).',
  },
  {
    question: 'What is a tritone?',
    answer:
      'An interval of six semitones. Spelling decides the name: C–F♯ is an augmented fourth; C–G♭ is a diminished fifth.',
  },
  {
    question: 'What is an octave in music?',
    answer:
      'The interval spanning 12 semitones between notes of the same letter name (C4 to C5). Frequencies double in equal temperament.',
  },
  {
    question: 'What is an ascending interval?',
    answer: 'Motion from a lower pitch to a higher pitch.',
  },
  {
    question: 'What is a descending interval?',
    answer: 'Motion from a higher pitch to a lower pitch.',
  },
  {
    question: 'What are enharmonic notes?',
    answer:
      'Different spellings of the same pitch class in equal temperament, such as C♯ and D♭.',
  },
  {
    question: 'What is the difference between C♯ and D♭?',
    answer:
      'They sound the same in equal temperament but create different interval names from a given origin (augmented unison vs minor second from C).',
  },
  {
    question: 'How do you identify a musical interval?',
    answer:
      'Count letter positions for the number, count semitones for the size, then compare size to the major/perfect prototype to get the quality.',
  },
  {
    question: 'How do you count semitones?',
    answer:
      'Move one fret, key, or half step at a time between the two pitches. C to D is two semitones; C to E♭ is three.',
  },
  {
    question: 'What is the difference between harmonic and melodic intervals?',
    answer:
      'Harmonic intervals sound simultaneously; melodic intervals sound in succession.',
  },
  {
    question: 'What is a compound interval?',
    answer:
      'An interval larger than an octave, such as a ninth (octave + second) or tenth (octave + third).',
  },
  {
    question: 'How do you calculate intervals between two notes?',
    answer:
      'Use this calculator: select both spellings and octaves, choose direction, and read the quality, number, and semitone distance. Spelling is required for a correct name.',
  },
];
