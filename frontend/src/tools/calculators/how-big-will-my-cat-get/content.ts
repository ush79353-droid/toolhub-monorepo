import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOW_BIG_CAT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HOW_BIG_CAT_FAQS = [
  {
    question: 'How is adult size estimated?',
    answer:
      'Omni multiplies current weight divided by age in weeks by 32 to project adult kilograms.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Growing kittens — the projection is a rough estimate and not a breed guarantee.',
  },
] as const;
