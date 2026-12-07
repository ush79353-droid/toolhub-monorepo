import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FT2_YD3_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'ft² to yd³' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FT2_YD3_FAQS = [
  {
    question: 'Volume of 54 ft² at 6 in depth?',
    answer: '54 × 6 / 324 = 1 cu yd.',
  },
] as const;
