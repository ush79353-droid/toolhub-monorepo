import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { SCALE_DEFS } from './scales';

export const MS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ms-what', label: 'What is a musical scale?' },
  { id: 'ms-how', label: 'How to use the music scale calculator' },
  { id: 'ms-major', label: 'Notes in a major scale' },
  { id: 'ms-find', label: 'How to find notes in a scale' },
  { id: 'ms-list', label: 'The list of music scales' },
  { id: 'ms-extra', label: 'Additional music theory explanations' },
  { id: 'ms-faq', label: 'FAQs' },
];

export const MAJOR_DEGREE_TABLE = [
  { degree: '1', note: 'C', fn: 'Tonic' },
  { degree: '2', note: 'D', fn: 'Supertonic' },
  { degree: '3', note: 'E', fn: 'Mediant' },
  { degree: '4', note: 'F', fn: 'Subdominant' },
  { degree: '5', note: 'G', fn: 'Dominant' },
  { degree: '6', note: 'A', fn: 'Submediant' },
  { degree: '7', note: 'B', fn: 'Leading tone' },
] as const;

export const SCALE_LIST = SCALE_DEFS.map((s, i) => ({
  no: i + 1,
  name: s.name,
  family: s.family,
}));

export const MS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a musical scale?',
    answer:
      'An ordered collection of pitches built from a root (tonic) using a fixed interval pattern. Scales supply the raw material for melodies and chords.',
  },
  {
    question: 'What are the notes in a major scale?',
    answer:
      'In C major: C D E F G A B. In any key the same W–W–H–W–W–W–H pattern starts from the chosen tonic.',
  },
  {
    question: 'How do you calculate a musical scale?',
    answer:
      'Start on the root, add the scale’s semitone steps in order, and spell each degree with the correct letter and accidental.',
  },
  {
    question: 'What is the difference between major and minor scales?',
    answer:
      'The third degree is major (4 semitones) in major scales and minor (3 semitones) in natural minor. Further degrees differ by mode (natural, harmonic, melodic).',
  },
  {
    question: 'How many notes are in a major scale?',
    answer: 'Seven distinct pitch classes before the octave repeats the tonic.',
  },
  {
    question: 'What is the formula for a major scale?',
    answer: 'W – W – H – W – W – W – H (semitones 2, 2, 1, 2, 2, 2, 1).',
  },
  {
    question: 'What is the formula for a natural minor scale?',
    answer: 'W – H – W – W – H – W – W (semitones 2, 1, 2, 2, 1, 2, 2).',
  },
  {
    question: 'What are the seven musical modes?',
    answer:
      'Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, and Locrian — rotations of the diatonic step pattern.',
  },
  {
    question: 'What is a pentatonic scale?',
    answer:
      'A five-note scale. Major pentatonic uses degrees 1–2–3–5–6 of major; minor pentatonic uses 1–♭3–4–5–♭7 of minor.',
  },
  {
    question: 'What is a blues scale?',
    answer:
      'A hexatonic scale adding a chromatic “blue” note to a pentatonic frame (for example A minor blues: A C D D♯ E G).',
  },
  {
    question: 'What is a chromatic scale?',
    answer:
      'All twelve pitch classes in semitone order within an octave.',
  },
  {
    question: 'What is the difference between whole steps and half steps?',
    answer:
      'A half step (H) is one semitone; a whole step (W) is two semitones.',
  },
  {
    question: 'What is the root note of a scale?',
    answer:
      'The tonic — degree 1 — that names the scale and anchors its interval pattern.',
  },
  {
    question: 'What are scale degrees?',
    answer:
      'Numbered positions in the scale (1–7 in heptatonic scales) with traditional function names such as tonic and dominant.',
  },
  {
    question: 'What is the difference between harmonic and melodic minor?',
    answer:
      'Harmonic minor raises the 7th of natural minor. Melodic minor ascending also raises the 6th; classical descending melodic minor matches natural minor.',
  },
  {
    question: 'How do I find the notes of a scale?',
    answer:
      'Apply the interval pattern from the root, or choose seven consecutive letters and add accidentals so each degree matches the pattern. This calculator does both.',
  },
  {
    question: 'Can the same scale be played in different keys?',
    answer:
      'Yes. Changing the root transposes the identical interval pattern to a new tonic.',
  },
];
