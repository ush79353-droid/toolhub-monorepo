import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MUTATION_RATE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const MUTATION_RATE_FAQS = [
  {
    question: 'Why divide by 2N for the phenotypic method?',
    answer:
      'Omni’s per-locus phenotypic estimate uses μ = x/(2N), reflecting diploid locus transmission assumptions.',
  },
  {
    question: 'What is P₀ in the fluctuation method?',
    answer:
      'P₀ is the fraction of cultures with zero mutants. Omni uses μ = −ln(P₀)/N.',
  },
] as const;
