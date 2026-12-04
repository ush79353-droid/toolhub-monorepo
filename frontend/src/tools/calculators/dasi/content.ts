import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DASI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is DASI?' },
  { id: 'formula', label: 'Formulas' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const DASI_FAQS = [
  {
    question: 'What is the maximum DASI score?',
    answer:
      '58.2 — the sum of all twelve weighted “Yes” responses from Hlatky et al. (1989).',
  },
  {
    question: 'How are VO₂peak and METs calculated?',
    answer:
      'VO₂peak (mL/kg/min) = 0.43 × DASI + 9.6; METs = VO₂peak ÷ 3.5.',
  },
] as const;
