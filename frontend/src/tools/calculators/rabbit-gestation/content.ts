import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RABBIT_GESTATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RABBIT_GESTATION_FAQS = [
  {
    question: 'What is Tapeti gestation?',
    answer: 'Omni lists Tapeti at 42 days from conception to birth.',
  },
  {
    question: 'When is the nest box due?',
    answer: 'Two days before the estimated birth date.',
  },
] as const;
