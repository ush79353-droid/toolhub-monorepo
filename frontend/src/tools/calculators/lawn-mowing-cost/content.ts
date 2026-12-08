import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LAWN_MOWING_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LAWN_MOWING_COST_FAQS = [
  {
    question: 'How is per-area cost calculated?',
    answer:
      'Total cost = price per area × lawn area after converting both to square metres.',
  },
  {
    question: 'What does the efficiency margin do?',
    answer:
      'Omni multiplies speed × width by the margin fraction (default 80%) to account for overlaps and turns.',
  },
] as const;
