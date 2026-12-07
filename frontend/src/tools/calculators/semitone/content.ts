import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  centsBetweenHz,
  formatTrimmed,
  frequencyAboveBySemitones,
  semitonesBetweenHz,
} from './calculation';

export const ST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'st-how', label: 'How to use this semitone calculator' },
  { id: 'st-semitone', label: 'What is a semitone?' },
  { id: 'st-cent', label: 'What is a cent in music?' },
  { id: 'st-hz', label: 'How to convert Hertz to semitones?' },
  { id: 'st-cents-conv', label: 'How to convert semitones to cents?' },
  { id: 'st-ratios', label: 'Frequency ratios and octaves' },
  { id: 'st-faq', label: 'FAQs' },
];

const up = semitonesBetweenHz(432, 440);
const upCents = centsBetweenHz(432, 440);
const downCents = centsBetweenHz(440, 432);
const oneSemiHz = frequencyAboveBySemitones(440, 1);

export const EXAMPLES = {
  up,
  upCents,
  downCents,
  upLabel: formatTrimmed(up, 5),
  upCentsLabel: formatTrimmed(upCents, 3),
  downCentsLabel: formatTrimmed(downCents, 3),
  oneSemiHz,
  oneSemiHzLabel: formatTrimmed(oneSemiHz, 2),
};

export const ST_FAQS: readonly FAQItem[] = [
  {
    question: 'How many cents are in a half step?',
    answer:
      'There are 100 cents in an equal-tempered semitone, also called a half step.',
  },
  {
    question: 'How many cents are in an octave?',
    answer: 'An octave contains 1200 cents in 12-tone equal temperament.',
  },
  {
    question: 'How many cents are between 440 Hz and 432 Hz?',
    answer: `Using c = 1200 × log₂(432 / 440) gives about ${EXAMPLES.downCentsLabel} cents. The negative sign means 432 Hz is lower than 440 Hz.`,
  },
  {
    question: 'How do I convert Hertz to semitones?',
    answer:
      'Use n = 12 × log₂(f₂ / f₁). For 432 Hz → 440 Hz that is about +0.31767 semitones.',
  },
  {
    question: 'How do I convert semitones to cents?',
    answer:
      'Multiply by 100: c = n × 100. One semitone is exactly 100 cents in equal temperament.',
  },
  {
    question: 'What is the difference between a semitone and a cent?',
    answer:
      'A semitone is the standard half-step interval. A cent is 1/100 of that semitone, used for fine tuning and small pitch differences.',
  },
  {
    question: 'Can a frequency interval be negative?',
    answer:
      'Yes. When f₂ is lower than f₁ the calculator reports negative semitones and cents so direction is preserved.',
  },
  {
    question: 'How many semitones are in an octave?',
    answer: 'Twelve semitones make one octave in 12-tone equal temperament.',
  },
  {
    question: 'What is the frequency of one semitone above 440 Hz?',
    answer: `f₂ = 440 × 2^(1/12) ≈ ${EXAMPLES.oneSemiHzLabel} Hz.`,
  },
];
