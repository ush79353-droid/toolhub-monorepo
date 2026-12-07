import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FCR_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'FCR' },
  { id: 'faq', label: 'FAQ' },
];

export const FCR_FAQS = [
  {
    question: 'What is meat FCR?',
    answer:
      'Omni meat FCR = total feed consumed ÷ live-weight gain (final − initial).',
  },
  {
    question: 'What about eggs and milk?',
    answer:
      'Milk uses feed ÷ milk kg. Eggs can use feed ÷ egg kg, or (feed × 12) ÷ egg count.',
  },
] as const;
