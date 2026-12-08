import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PUNNETT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PUNNETT_FAQS = [
  {
    question: 'What do A and a mean?',
    answer:
      'A is the dominant allele and a is recessive. Phenotype shows A unless the genotype is aa.',
  },
  {
    question: 'Why do percentages use four cells?',
    answer:
      'Each parent contributes two gametes in the square, giving four equally likely offspring genotypes.',
  },
] as const;
