import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EASI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is EASI?' },
  { id: 'formula', label: 'How EASI Is Calculated' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const EASI_FAQS = [
  {
    question: 'What is the maximum EASI score?',
    answer:
      '72 — each of four body regions can contribute area × severity × multiplier up to that total.',
  },
  {
    question: 'Does EASI diagnose eczema?',
    answer:
      'No. EASI is an educational severity index and does not diagnose atopic dermatitis.',
  },
] as const;
