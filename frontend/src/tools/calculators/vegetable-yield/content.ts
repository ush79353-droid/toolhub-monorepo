import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VEGETABLE_YIELD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const VEGETABLE_YIELD_FAQS = [
  {
    question: 'How is expected yield calculated?',
    answer:
      'Convert row length to feet, then multiply by rows and the crop’s Omni yield rate (kg per foot of row).',
  },
  {
    question: 'What do the garden dimensions include?',
    answer:
      'Omni adds path margins around rows using station spacing so length, width, and area estimate the full bed.',
  },
] as const;
