import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const REDUCE_YOUR_PLASTIC_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const REDUCE_YOUR_PLASTIC_FAQS = [
  {
    question: 'Which items are counted?',
    answer:
      'Only checked items. Unchecked categories stay out of the current and goal totals.',
  },
  {
    question: 'Are the masses the same as Plastic Footprint?',
    answer:
      'Yes — Omni’s average grams-per-item factors, with the same frequency units.',
  },
] as const;
