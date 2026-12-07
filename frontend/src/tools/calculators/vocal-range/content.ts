import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { calculateVocalRange, midiFromNote } from './calculation';
import { DEFAULT_VOICE_TYPES } from './voice-types';

export const VR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vr-what', label: 'What is vocal range?' },
  { id: 'vr-how', label: 'How to use the vocal range calculator' },
  { id: 'vr-types', label: 'Voice types and voice type identification' },
  { id: 'vr-find', label: 'How to find your vocal range' },
  { id: 'vr-chart', label: 'Vocal range chart' },
  { id: 'vr-faq', label: 'FAQs' },
];

const c3c5 = calculateVocalRange({
  lowNote: 'C',
  lowOctave: 3,
  highNote: 'C',
  highOctave: 5,
  adjustVoiceGroups: false,
  overrides: {},
});

export const EXAMPLES = {
  c3c5Semitones: c3c5.semitones,
  c3c5Best: c3c5.bestMatch?.name ?? '—',
  midiC4: midiFromNote('C', 4),
  midiA4: midiFromNote('A', 4),
  voiceTable: DEFAULT_VOICE_TYPES,
};

export const VR_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I increase my vocal range?',
    answer:
      'Gentle daily warm-ups, hydration, and guided technique usually help more than forcing extremes. Progress varies; stop if anything hurts and consider a qualified teacher.',
  },
  {
    question: "What is Mariah Carey's vocal range?",
    answer:
      'Published claims vary by recording, live night, and how whistle/falsetto notes are counted. Treat viral “exact” ranges as unverified marketing, not a lab measurement.',
  },
  {
    question: 'What are the six voice types?',
    answer:
      'Traditionally soprano, mezzo-soprano, contralto, tenor, baritone, and bass. Countertenor is an additional commonly recognized high male category included in this tool.',
  },
  {
    question: 'What is a soprano?',
    answer:
      'Typically the highest female classification, often centering around roughly C4–C6 in textbook charts — actual fach depends on tessitura and timbre too.',
  },
  {
    question: 'What is a mezzo-soprano?',
    answer:
      'The middle female classification, generally sitting between soprano and contralto reference ranges with substantial overlap.',
  },
  {
    question: 'What is a contralto?',
    answer:
      'The lower female classification (alto). True contraltos are less common; many altos are mezzos with a strong low extension.',
  },
  {
    question: 'What is a tenor?',
    answer:
      'A higher male classification, often charted near C3–C5. Pop “tenor” labels sometimes differ from classical fach.',
  },
  {
    question: 'What is a baritone?',
    answer:
      'The middle male classification, commonly overlapping both tenor and bass reference spans.',
  },
  {
    question: 'What is a bass voice?',
    answer:
      'The lowest common male classification, often referenced near E2–E4 on educational charts.',
  },
  {
    question: 'Can vocal range change over time?',
    answer:
      'Yes. Age, training, health, hormones, and repertoire can shift both extremes and comfortable tessitura across a career.',
  },
];
