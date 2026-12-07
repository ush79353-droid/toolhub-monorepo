import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CRUSHED_STONE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Crushed Stone' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CRUSHED_STONE_FAQS = [
  {
    question: 'Omni patio example 15×11 ft at 2 in with 10% waste?',
    answer: 'About 1.12 yd³ and ~1.7 US tons using 1.5 ton/yd³ density.',
  },
] as const;
