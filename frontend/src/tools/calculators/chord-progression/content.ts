import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { generateProgression } from './calculation';

export const PROG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'prog-what', label: 'What is a chord progression?' },
  {
    id: 'prog-how',
    label: 'How do chord progressions work?',
  },
  { id: 'prog-common', label: 'The most common chord progressions' },
  { id: 'prog-use', label: 'How to use the chord progression generator' },
  { id: 'prog-faq', label: 'FAQs' },
];

const cPop = generateProgression('C', 'major', 'I - V - vi - IV');
const c251 = generateProgression('C', 'major', 'ii - V - I');
const aMin = generateProgression('A', 'natural-minor', 'i - VI - III - VII');

export const PROG_FAQS: readonly FAQItem[] = [
  {
    question: 'How to write chord progressions?',
    answer:
      'Pick a key, list its diatonic chords by scale degree, then choose a Roman-numeral pattern (or invent one). This generator writes the sounding chord names for you.',
  },
  {
    question: 'How do chord progressions work?',
    answer:
      'Each numeral is a scale degree with a quality (major/minor/diminished). Moving between degrees creates tension and release—the backbone of tonal song form.',
  },
  {
    question: 'How to recognize chord progressions?',
    answer:
      'Identify the key, name each chord’s root relative to that key, and map roots to Roman numerals. Recurring loops (I–V–vi–IV, ii–V–I) are easy tells.',
  },
  {
    question: 'How to make a jazz chord progression?',
    answer:
      'Start with ii–V–I, I–vi–ii–V, or iii–vi–ii–V. Jazz often dresses these as sevenths/extensions; the degree pattern still holds.',
  },
  {
    question: 'What is the most common chord progression?',
    answer: `In modern pop, I–V–vi–IV is extremely common (in C: ${cPop.chords.map((c) => c.chordName).join(' – ')}). Genre still matters—blues and jazz favor other loops.`,
  },
  {
    question: 'Can I create my own chord progression?',
    answer:
      'Yes—switch to custom input and type numerals such as I - V - vi - IV or ii - V - I. Invalid tokens are rejected with an error message.',
  },
  {
    question: 'What do Roman numerals mean in music?',
    answer:
      'They mark scale degrees. Uppercase ≈ major (or dominant), lowercase ≈ minor, and ° marks diminished (vii°).',
  },
  {
    question: 'Do chord progressions work in every key?',
    answer:
      'Yes. The same numerals transpose: I–V–vi–IV in G is G–D–Em–C. Degrees stay fixed; note names change with the tonic.',
  },
];

export const COMMON_EXAMPLES = [
  {
    title: 'I – V – vi – IV',
    blurb: 'Pop four-chord loop.',
    example: `C major: ${cPop.chords.map((c) => c.chordName).join(' – ')}`,
  },
  {
    title: 'I – IV – V',
    blurb: 'Primary triads.',
    example: 'C major: C – F – G',
  },
  {
    title: 'I – vi – IV – V',
    blurb: '1950s progression.',
    example: 'C major: C – Am – F – G',
  },
  {
    title: 'vi – IV – I – V',
    blurb: 'Emotional minor-start loop in major key.',
    example: 'C major: Am – F – C – G',
  },
  {
    title: 'ii – V – I',
    blurb: 'Jazz cadence.',
    example: `C major: ${c251.chords.map((c) => c.chordName).join(' – ')}`,
  },
  {
    title: 'i – VI – III – VII',
    blurb: 'Natural-minor pop loop.',
    example: `A minor: ${aMin.chords.map((c) => c.chordName).join(' – ')}`,
  },
] as const;
