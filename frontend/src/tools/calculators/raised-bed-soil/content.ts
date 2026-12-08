import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAISED_BED_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RAISED_BED_FAQS = [
  {
    question: 'How is soil volume calculated?',
    answer:
      'Volume (m³) = number of beds × depth × length × width after converting all dimensions to metres.',
  },
  {
    question: 'Do mix percentages need to total 100%?',
    answer: 'Yes — topsoil + compost + other must sum to 100% (or 1.0 as fractions).',
  },
] as const;
