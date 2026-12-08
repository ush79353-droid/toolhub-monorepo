import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HWE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HWE_FAQS = [
  {
    question: 'What does Hardy–Weinberg assume?',
    answer:
      'Random mating, no selection, mutation, migration, or drift — genotype frequencies follow pᵢ² and 2pᵢpⱼ.',
  },
  {
    question: 'What is carrier frequency mode?',
    answer:
      'For an autosomal recessive disease given as 1 in N affected, Omni uses q=√(1/N) and carriers ≈ 2pq.',
  },
] as const;
