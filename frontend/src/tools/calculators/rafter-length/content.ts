import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAFTER_LENGTH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Rafter length' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RAFTER_LENGTH_FAQS = [
  {
    question: 'What size rafters for a 12 ft span at 4:12?',
    answer:
      'Run = span/2 = 6 ft. Pitch 4:12 is 33.333%. Rafter ≈ 6 ft 4 in (Omni FAQ).',
  },
] as const;
