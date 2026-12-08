import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VEGETABLE_SEED_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const VEGETABLE_SEED_FAQS = [
  {
    question: 'How are counts calculated?',
    answer:
      'floor(row length ÷ spacing) × number of rows for seeds and seedlings.',
  },
  {
    question: 'Why are defaults in cm?',
    answer:
      'Omni crop spacings are stored in inches and converted to centimeters here.',
  },
] as const;
