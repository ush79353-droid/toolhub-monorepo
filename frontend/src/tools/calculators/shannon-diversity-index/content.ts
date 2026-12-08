import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHANNON_DIVERSITY_INDEX_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SHANNON_DIVERSITY_INDEX_FAQS = [
  {
    question: 'What is H′?',
    answer:
      'Shannon diversity H′ = −Σ pᵢ ln(pᵢ) (natural log by default), where pᵢ is each species’ share of total abundance.',
  },
  {
    question: 'What is evenness?',
    answer:
      'Evenness is H′ divided by the maximum possible H′ for the observed species count S (log_b S).',
  },
] as const;
