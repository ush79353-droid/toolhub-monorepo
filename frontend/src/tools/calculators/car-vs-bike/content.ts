import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAR_VS_BIKE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CAR_VS_BIKE_FAQS = [
  {
    question: 'What does extra life expectancy mean here?',
    answer:
      'Omni converts estimated bike commute time over the horizon into a days display. It is not a clinical prediction.',
  },
  {
    question: 'Is PKR converted with live FX?',
    answer:
      'No. Gas price and expenses are denomination-only PKR amounts you enter.',
  },
] as const;
