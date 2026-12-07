import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MORTAR_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Mortar' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const MORTAR_FAQS = [
  {
    question: 'How many 80 lb bags for 5000 utility bricks at yield 24?',
    answer: '5000 ÷ 24 = 208.33 → round up to 209 bags.',
  },
] as const;
