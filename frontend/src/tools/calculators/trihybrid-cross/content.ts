import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TRIHYBRID_CROSS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TRIHYBRID_CROSS_FAQS = [
  {
    question: 'How many offspring boxes?',
    answer: 'An 8×8 Punnett square has 64 equally likely offspring genotypes.',
  },
  {
    question: 'What does A_B_C_ mean?',
    answer:
      'At least one dominant allele at each locus (phenotypic class, not a genotype).',
  },
] as const;
