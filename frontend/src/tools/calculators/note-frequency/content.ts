import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  buildFrequencyChart,
  frequencyHz,
  formatFixed,
  wavelengthMeters,
} from './calculation';
import { SPEED_OF_SOUND_M_S } from './types';

export const NF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'nf-frequency', label: 'The frequency of musical notes' },
  { id: 'nf-how', label: 'How to use the note frequency calculator' },
  { id: 'nf-chart', label: 'The note frequency chart' },
  { id: 'nf-faq', label: 'FAQs' },
];

export const FREQUENCY_CHART = buildFrequencyChart(2);

const a4 = frequencyHz('A', 4);
const c4 = frequencyHz('C', 4);
const c5 = frequencyHz('C', 5);
const a3 = frequencyHz('A', 3);
const a5 = frequencyHz('A', 5);
const a4Wl = wavelengthMeters(a4);

export const EXAMPLES = {
  a4,
  c4,
  c5,
  a3,
  a5,
  a4Label: formatFixed(a4, 2),
  c4Label: formatFixed(c4, 2),
  c5Label: formatFixed(c5, 2),
  a3Label: formatFixed(a3, 2),
  a5Label: formatFixed(a5, 2),
  a4WlLabel: formatFixed(a4Wl, 2),
  speed: SPEED_OF_SOUND_M_S,
};

export const NF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the frequency of a musical note?',
    answer:
      'Frequency is how many sound-pressure cycles occur each second, measured in hertz (Hz). Higher frequency means a higher pitch. In twelve-tone equal temperament with A4 = 440 Hz, every other note’s frequency follows f = 440 × 2^((n − 69) / 12) using its MIDI note number n.',
  },
  {
    question: 'Why is A4 tuned to 440 Hz?',
    answer:
      'A4 = 440 Hz is the widely adopted modern concert-pitch reference (ISO 16). Ensembles may use nearby standards (for example 442 Hz), but this calculator uses 440 Hz so results match common charts and MIDI conventions.',
  },
  {
    question: 'What is scientific pitch notation?',
    answer:
      'Scientific pitch notation labels each pitch by letter name plus octave number. Middle C is C4; the A above it is A4. Octave numbers change at C, so B3 is immediately below C4.',
  },
  {
    question: 'How does octave change affect frequency?',
    answer:
      'Raising a pitch by one octave doubles its frequency; lowering by one octave halves it. Example: A3 = 220 Hz, A4 = 440 Hz, A5 = 880 Hz.',
  },
  {
    question: 'Do C♯ and D♭ have the same frequency?',
    answer:
      'In equal temperament, yes — enharmonic spellings share a pitch class and therefore the same frequency. Notation may still prefer sharps or flats for key spelling.',
  },
  {
    question: 'How is wavelength related to frequency?',
    answer: `Wavelength λ = v / f, where v is the speed of sound and f is frequency. This calculator uses v = ${SPEED_OF_SOUND_M_S} m/s (about 20 °C in dry air). Higher pitches have shorter wavelengths.`,
  },
  {
    question: 'What is a MIDI note number?',
    answer:
      'MIDI maps pitches to integers. A4 is 69 and C4 (middle C) is 60. The formula n = 12 × (octave + 1) + pitch class places C0 at MIDI 12 and keeps A4 at 69.',
  },
  {
    question: 'Does temperature change the result?',
    answer:
      'Frequency from equal temperament does not depend on temperature. Wavelength does, because the speed of sound changes with air conditions. Without a temperature input, wavelength uses the fixed 343 m/s reference stated on the page.',
  },
];
