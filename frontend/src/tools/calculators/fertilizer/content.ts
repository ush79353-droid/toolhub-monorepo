import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FERTILIZER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FERTILIZER_FAQS = [
  {
    question: 'What do the N-P-K numbers mean?',
    answer:
      'They are percent by weight of nitrogen (N), phosphate (P₂O₅), and potash (K₂O) on the bag — not elemental P or K.',
  },
  {
    question: 'How is fertilizer rate calculated?',
    answer:
      'Omni uses fertilizer rate = desired N rate ÷ (N% ÷ 100). Multiply by lawn area/10 000 m² to get kilograms needed.',
  },
] as const;
