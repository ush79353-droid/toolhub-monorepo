import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QPCR_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const QPCR_FAQS = [
  {
    question: 'What slope means ~100% efficiency?',
    answer:
      'A standard-curve slope near −3.32 gives amplification ≈ 2 and efficiency ≈ 100%.',
  },
  {
    question: 'Must slope be negative?',
    answer:
      'Typical dilution curves yield a negative slope. Zero slope is invalid.',
  },
] as const;
