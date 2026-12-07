import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CELL_DILUTION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dilution math' },
  { id: 'faq', label: 'FAQ' },
];

export const CELL_DILUTION_FAQS = [
  {
    question: 'What does volume for suspension mean?',
    answer:
      'V₁ — the aliquot of stock cell suspension you transfer into the final mix.',
  },
  {
    question: 'What is the dilution factor?',
    answer: 'C₁ ÷ C₂ (equivalently V₂ ÷ V₁ when the equation holds).',
  },
] as const;
