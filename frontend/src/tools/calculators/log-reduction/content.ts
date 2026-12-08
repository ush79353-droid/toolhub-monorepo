import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LOG_REDUCTION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LOG_REDUCTION_FAQS = [
  {
    question: 'What is a 1-log reduction?',
    answer: 'A 1-log reduction means CFU fall by a factor of 10 (90% killed).',
  },
  {
    question: 'How do mantissa and exponent work?',
    answer:
      'CFU = mantissa × 10^exponent. Defaults follow Omni-style ×10⁷ initial and ×10⁵ final.',
  },
] as const;
