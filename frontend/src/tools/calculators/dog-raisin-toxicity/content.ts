import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_RAISIN_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Threshold' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_RAISIN_FAQS = [
  {
    question: 'How is the toxic amount calculated?',
    answer:
      'Omni uses about 0.0028 × body weight in kg for toxic raisin mass, then converts to an approximate raisin count by size.',
  },
  {
    question: 'Is any amount safe?',
    answer:
      'No reassurance of safety — grapes and raisins can cause kidney injury. Contact a veterinarian immediately if any were eaten.',
  },
] as const;
