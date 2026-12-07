import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAILY_LIGHT_INTEGRAL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DAILY_LIGHT_INTEGRAL_FAQS = [
  {
    question: 'What is DLI?',
    answer:
      'Daily Light Integral is the total photosynthetic photon dose over a day, in mol/m²/day.',
  },
  {
    question: 'Can I solve for PPFD or hours?',
    answer:
      'Yes — enter any two of light hours, PPFD, and DLI; the third is solved.',
  },
] as const;
