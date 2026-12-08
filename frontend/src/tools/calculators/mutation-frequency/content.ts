import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MUTATION_FREQUENCY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const MUTATION_FREQUENCY_FAQS = [
  {
    question: 'What is mutation frequency?',
    answer:
      'Omni defines μ as observed mutants divided by the number of cells in the culture (m/N).',
  },
  {
    question: 'Do I need plating corrections?',
    answer:
      'This tool uses the raw Omni ratio. Apply dilution or plating-efficiency factors upstream if your protocol requires them.',
  },
] as const;
