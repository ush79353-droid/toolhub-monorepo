import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { calculateInversion } from './calculation';

export const INV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'inv-how', label: 'How to use the chord inversion calculator' },
  { id: 'inv-what', label: 'What is a chord inversion?' },
  {
    id: 'inv-how-work',
    label: 'How do chord inversions work?',
  },
  { id: 'inv-write', label: 'How do I write a chord inversion?' },
  {
    id: 'inv-notation',
    label: 'Figured bass vs slash chords',
  },
  { id: 'inv-slash', label: 'Slash chords' },
  { id: 'inv-compare', label: 'Side-by-side comparison' },
  { id: 'inv-faq', label: 'FAQs' },
];

const cMaj0 = calculateInversion({
  root: 'C',
  chordType: 'maj',
  inversionIndex: 0,
});
const cMaj1 = calculateInversion({
  root: 'C',
  chordType: 'maj',
  inversionIndex: 1,
});
const cMaj2 = calculateInversion({
  root: 'C',
  chordType: 'maj',
  inversionIndex: 2,
});
const d7_1 = calculateInversion({
  root: 'D',
  chordType: 'dom7',
  inversionIndex: 1,
});
const dm7_3 = calculateInversion({
  root: 'D',
  chordType: 'min7',
  inversionIndex: 3,
});

export const COMPARISON_ROWS = [
  {
    label: cMaj0.inversionLabel,
    notes: cMaj0.invertedJoined,
    bass: cMaj0.bassNote,
    slash: cMaj0.slashNotation,
    figured: cMaj0.figuredBass,
  },
  {
    label: cMaj1.inversionLabel,
    notes: cMaj1.invertedJoined,
    bass: cMaj1.bassNote,
    slash: cMaj1.slashNotation,
    figured: cMaj1.figuredBass,
  },
  {
    label: cMaj2.inversionLabel,
    notes: cMaj2.invertedJoined,
    bass: cMaj2.bassNote,
    slash: cMaj2.slashNotation,
    figured: cMaj2.figuredBass,
  },
] as const;

export const INV_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the notes of a D dominant seventh in first inversion?',
    answer: `D7 tones are D, F#, A, C. First inversion is ${d7_1.invertedJoined} with bass ${d7_1.bassNote} (${d7_1.slashNotation}).`,
  },
  {
    question: 'What are the notes of a D minor seventh in third inversion?',
    answer: `Dm7 tones are D, F, A, C. Third inversion is ${dm7_3.invertedJoined} with bass ${dm7_3.bassNote} (${dm7_3.slashNotation}).`,
  },
  {
    question: 'What seventh chord inversions are there?',
    answer:
      'Four: root position (root in the bass), first (3rd in the bass), second (5th in the bass), and third (7th in the bass).',
  },
  {
    question: 'What is the difference between root position and first inversion?',
    answer:
      'Root position has the chord root as the lowest note. First inversion raises the root an octave so the third is lowest—the pitch classes stay the same.',
  },
  {
    question: 'Does a chord inversion change the chord name?',
    answer:
      'The quality and root identity stay the same. Notation often adds a slash bass (C/E) to show the inversion without renaming the chord to Em.',
  },
  {
    question: 'What is slash chord notation?',
    answer:
      'Write Chord/Bass, e.g. C/E. The left side is the harmony; the right side is the sounding bass note.',
  },
  {
    question: 'Can every chord be inverted?',
    answer:
      'Any chord with N distinct tones has N bass positions (including root position). Two-note power chords have root and first inversion only.',
  },
  {
    question: 'What is the difference between an inversion and a voicing?',
    answer:
      'Inversion names which chord tone is in the bass. Voicing describes spacing, doubling, and octave choices above that bass.',
  },
];
