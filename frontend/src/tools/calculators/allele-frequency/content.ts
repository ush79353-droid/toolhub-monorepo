import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ALLELE_FREQUENCY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const ALLELE_FREQUENCY_FAQS = [
  {
    question: 'What do p and q mean?',
    answer:
      'Under Hardy–Weinberg, p is the healthy (wild-type) allele frequency and q is the mutant allele frequency, with p + q = 1.',
  },
  {
    question: 'Why use the square root of disease frequency?',
    answer:
      'For an autosomal recessive disease, affected people are q² of the population, so q = √(disease frequency) when HWE holds.',
  },
] as const;
