import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_HEAT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Timeline' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_HEAT_FAQS = [
  {
    question: 'How long does a heat last?',
    answer:
      'Omni estimates about 18–21 days from the first day of the cycle for a typical heat window.',
  },
  {
    question: 'When is the next heat?',
    answer:
      'Often about 5–8 months later (152–244 days), or use your known interval in months × 30.44 days.',
  },
] as const;
