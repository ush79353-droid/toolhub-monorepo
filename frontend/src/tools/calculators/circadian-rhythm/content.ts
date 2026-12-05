import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CIRCADIAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Circadian Rhythm?' },
  { id: 'how-calc', label: 'How This Calculator Works' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const CIRCADIAN_FAQS = [
  {
    question: 'Does this reset my circadian clock?',
    answer:
      'No. It only estimates bedtimes by subtracting sleep-cycle lengths and fall-asleep latency from a target wake time. It does not measure or reset circadian phase.',
  },
  {
    question: 'What cycle length is used?',
    answer:
      'The default average cycle is 90 minutes. You can enter custom cycle lengths when enabled.',
  },
] as const;
