import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { noteDurationMs } from './calculation';
import { formatMs } from '../bpm/calculation';

export const DR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dr-why', label: 'Why are delay and reverb important?' },
  {
    id: 'dr-useful',
    label: 'The usefulness of a reverb time calculator',
  },
  { id: 'dr-how', label: 'How do I calculate reverb time?' },
  { id: 'dr-predelay', label: 'What is pre-delay in reverb?' },
  { id: 'dr-faq', label: 'FAQs' },
];

const q120 = noteDurationMs(120, 'quarter');
const e120 = noteDurationMs(120, 'eighth');
const s120 = noteDurationMs(120, 'sixteenth');
const h120 = noteDurationMs(120, 'half');

export const DR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is decay in reverb?',
    answer:
      'Decay is how long the reverberant tail takes to fade after the dry sound (and after any pre-delay). Longer decay feels like a larger or more reflective space; shorter decay keeps the mix dryer and clearer.',
  },
  {
    question: 'How do I calculate BPM by ear?',
    answer:
      'Tap along for several bars, count the beats in a measured number of seconds, then BPM ≈ (beats ÷ seconds) × 60. Or use the BPM Calculator’s tap tempo for a live estimate.',
  },
  {
    question: 'How long is a quarter note in 120 BPM?',
    answer: `At 120 BPM, one quarter-note beat lasts ${formatMs(q120)} (60000 ÷ 120).`,
  },
  {
    question: 'How long is an eighth note in 120 BPM?',
    answer: `At 120 BPM, an eighth note lasts ${formatMs(e120)} (half of a quarter note).`,
  },
  {
    question: 'What is a good pre-delay time for reverb?',
    answer:
      'It depends on tempo, source, and taste. Tempo-synced sixteenths or thirty-seconds often keep vocals clear; longer pre-delays separate the dry attack more. Treat presets as starting points and listen.',
  },
  {
    question: 'What is the difference between pre-delay and decay?',
    answer:
      'Pre-delay is the wait before reverb begins. Decay is how long the reverb takes to fade once it has started. They control different parts of the effect timeline.',
  },
  {
    question: 'Can reverb decay be synchronized to BPM?',
    answer:
      'You can use note lengths as timing references so tails relate to the groove, but real acoustic RT60 is not uniquely determined by tempo. Syncing is a creative choice, not a physics requirement.',
  },
  {
    question: 'What is the difference between delay and reverb?',
    answer:
      'Delay creates distinct, countable repeats. Reverb is a dense cloud of reflections that imply space. Both benefit from tempo-aware timing so they sit with the music.',
  },
  {
    question: 'How does time signature affect note duration?',
    answer:
      'Written note lengths still follow the same quarter-note BPM math. Time signature changes the pulse grouping—e.g. 6/8 feels in dotted-quarter beats—so the calculator shows that pulse separately from the selected note duration.',
  },
];

export const EXAMPLE_NOTE_ROWS = [
  { label: 'Quarter note', ms: q120 },
  { label: 'Half note', ms: h120 },
  { label: 'Eighth note', ms: e120 },
  { label: 'Sixteenth note', ms: s120 },
] as const;
