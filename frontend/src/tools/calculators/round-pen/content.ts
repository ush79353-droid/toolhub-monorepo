import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROUND_PEN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Round pen' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROUND_PEN_FAQS = [
  {
    question: 'How many 12 ft panels for a 60 ft round pen?',
    answer: '16 panels (Omni FAQ): ceil(60π / 12).',
  },
] as const;
