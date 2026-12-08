import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLANT_SPACING_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PLANT_SPACING_FAQS = [
  {
    question: 'How many plants fit in a square grid?',
    answer:
      'With no border: rows = floor(width / spacing) + 1 and columns = floor(length / spacing) + 1; multiply them. A 3×2 m bed at 50 cm spacing holds 35 plants.',
  },
  {
    question: 'What changes for triangular spacing?',
    answer:
      'Row pitch is spacing × 0.866 (≈ √3/2). Odd and even rows can differ by one plant; totals use Omni’s floor/ceil mix.',
  },
] as const;
