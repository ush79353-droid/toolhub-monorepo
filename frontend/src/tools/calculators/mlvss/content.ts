import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MLVSS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const MLVSS_FAQS = [
  {
    question: 'What is MLVSS?',
    answer:
      'Mixed liquor volatile suspended solids — the organic fraction of MLSS, estimated as MLSS minus fixed solids (lab) or via F/M loading (industrial).',
  },
  {
    question: 'Why convert g/L to mg/L?',
    answer:
      'Omni reports MLVSS concentration in mg/L; multiply (MLSS − fixed solids) in g/L by 1000.',
  },
] as const;
