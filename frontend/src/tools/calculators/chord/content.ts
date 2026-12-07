import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { calculateChord } from './calculation';

export const CHORD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'chord-what', label: 'What is a chord in music?' },
  { id: 'chord-how', label: 'How the chord calculator works' },
  {
    id: 'chord-examples',
    label: 'A chord notes and C chord notes — examples',
  },
  { id: 'chord-faq', label: 'FAQs' },
];

const cMaj = calculateChord({ root: 'C', chordType: 'maj', key: 'none' });
const aMaj = calculateChord({ root: 'A', chordType: 'maj', key: 'none' });
const cMin = calculateChord({ root: 'C', chordType: 'min', key: 'none' });
const cDim = calculateChord({ root: 'C', chordType: 'dim', key: 'none' });

export const EXAMPLE_ROWS = [
  {
    name: cMaj.chordName,
    scale: 'C, D, E, F, G, A, B',
    formula: cMaj.formula,
    notes: cMaj.notesJoined,
  },
  {
    name: aMaj.chordName,
    scale: 'A, B, C#, D, E, F#, G#',
    formula: aMaj.formula,
    notes: aMaj.notesJoined,
  },
  {
    name: cMin.chordName,
    scale: 'C, D, Eb, F, G, Ab, Bb',
    formula: cMin.formula,
    notes: cMin.notesJoined,
  },
  {
    name: cDim.chordName,
    scale: '— (triad from formula)',
    formula: cDim.formula,
    notes: cDim.notesJoined,
  },
] as const;

export const CHORD_FAQS: readonly FAQItem[] = [
  {
    question: 'How to build chords?',
    answer:
      'Start from a root (or a major/minor scale on that root), then take the scale degrees in the chord formula—for a major triad, degrees 1, 3, and 5. The calculator applies the same idea with semitone formulas and degree-aware spelling.',
  },
  {
    question: 'Which is the most fundamental chord in music?',
    answer:
      'The major and minor triads—three-note stacks of a root, a third, and a fifth—are the foundation of tonal harmony. Most other chord types extend or alter that structure.',
  },
  {
    question: 'What is a major chord in music?',
    answer: `A major triad is root + major third + perfect fifth (formula 1, 3, 5). Example: ${cMaj.chordName} = ${cMaj.notesJoined}.`,
  },
  {
    question: 'What is a minor chord?',
    answer: `A minor triad is root + minor third + perfect fifth (1, b3, 5). Example: ${cMin.chordName} = ${cMin.notesJoined}.`,
  },
  {
    question: 'What is the difference between major and minor chords?',
    answer:
      'Both share the root and perfect fifth. The third differs: major uses a major third (4 semitones); minor uses a minor third (3 semitones). That single change flips the bright/dark quality.',
  },
  {
    question: 'What notes make up a C major chord?',
    answer: `${cMaj.notesJoined}.`,
  },
  {
    question: 'How do I calculate a diminished chord?',
    answer: `Use 1, b3, b5. From C that is ${cDim.notesJoined}.`,
  },
  {
    question: 'What is a seventh chord?',
    answer:
      'A seventh chord adds a seventh above the triad—major 7, minor 7 (b7), or diminished 7 (bb7)—creating four-note harmony used widely in jazz, pop, and classical music.',
  },
  {
    question: 'Can I use this chord calculator for guitar and piano?',
    answer:
      'Yes for note content: the spelled tones are instrument-agnostic. Guitar shapes and piano voicings still depend on fingering, inversion, and octave placement.',
  },
  {
    question: 'What are extended chords?',
    answer:
      'Extensions stack 9ths, 11ths, and/or 13ths on top of seventh chords (e.g. major 9, dominant 13). They add color while keeping the same root-quality identity.',
  },
];
