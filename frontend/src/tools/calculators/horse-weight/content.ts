import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HORSE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HORSE_WEIGHT_FAQS = [
  {
    question: 'Which measurements do I need?',
    answer:
      'Height (A), neck circumference (B), heart girth (C), and body length (D) in centimeters.',
  },
  {
    question: 'Why pick Arabian, Pony, or Stock?',
    answer:
      'Omni uses type-specific divisors and ideal-weight offsets for those three body types.',
  },
] as const;
