import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { calculateTranspose } from './calculation';

export const CT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ct-how-use', label: 'How to use the chord transposer' },
  { id: 'ct-how-transpose', label: 'How to transpose chords' },
  { id: 'ct-enharmonics', label: 'A note on enharmonics and scales' },
  { id: 'ct-faq', label: 'FAQs' },
];

const fMajUp2 = calculateTranspose({
  root: 'F',
  chordType: 'maj',
  method: 'interval',
  intervalSemitones: 2,
  destinationRoot: 'G',
  direction: 'up',
});

// FAQ fixture: C minor up a perfect fifth (Eb→Bb song transpose = +7).
const cMinUpP5 = calculateTranspose({
  root: 'C',
  chordType: 'min',
  method: 'interval',
  intervalSemitones: 7,
  destinationRoot: 'G',
  direction: 'up',
});

const g7CtoD = calculateTranspose({
  root: 'G',
  chordType: 'dom7',
  method: 'interval',
  intervalSemitones: 2,
  destinationRoot: 'D',
  direction: 'up',
});

const cMajUp2 = calculateTranspose({
  root: 'C',
  chordType: 'maj',
  method: 'interval',
  intervalSemitones: 2,
  destinationRoot: 'D',
  direction: 'up',
});

export { cMajUp2, cMinUpP5, fMajUp2, g7CtoD };

export const CT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is F major transposed up two semitones?',
    answer: `F Major up a major second is ${fMajUp2.transposedChordName} (${fMajUp2.transposedJoined}).`,
  },
  {
    question:
      'What is C minor transposed from the key of E flat major to the key of B flat major?',
    answer: `E♭ major → B♭ major is a perfect fifth (+7 semitones). Moving C minor by the same interval yields ${cMinUpP5.transposedChordName} (${cMinUpP5.transposedJoined}).`,
  },
  {
    question: 'What is G7 transposed from the key of C to the key of D?',
    answer: `C → D is +2 semitones, so G7 becomes ${g7CtoD.transposedChordName} (${g7CtoD.transposedJoined}). Every tone—including the seventh—moves together.`,
  },
  {
    question: 'How do I transpose chords to another key?',
    answer:
      'Use interval mode and pick the semitone distance between keys, or key mode to measure that distance from your chord root to a destination pitch, then choose up or down.',
  },
  {
    question: 'Do chord qualities change when transposed?',
    answer:
      'No. A major chord stays major, a minor stays minor, and sevenths keep their same interval formula—only the sounding pitch level changes.',
  },
  {
    question: 'What is the difference between transposing up and down?',
    answer:
      'Up adds semitones to every tone; down subtracts the same count. Both use modulo-12 pitch classes so results wrap around the octave.',
  },
  {
    question: 'What are enharmonic equivalents?',
    answer:
      'Notes that sound the same pitch but are spelled differently (C♯ vs D♭). Spelling often follows the destination key or a flat/sharp preference after the move.',
  },
  {
    question: 'Can I transpose seventh chords?',
    answer:
      'Yes. Select forms such as maj7, m7, or dominant 7; the engine shifts root, third, fifth, and seventh by the same interval.',
  },
];
