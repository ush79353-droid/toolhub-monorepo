import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const JUNCTION_BOX_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Junction Box Sizer Does' },
  { id: 'formula', label: 'NEC 2020 314.28 Rules' },
  { id: 'faq', label: 'FAQ' },
];

export const JUNCTION_BOX_FAQS = [
  {
    question: 'Straight vs angle pulls?',
    answer:
      'Straight pulls use 8× the largest raceway trade size along that axis. Angle/U pulls use 6× the largest trade size in a row plus the other trade sizes in that row. The governing (largest) requirement sets each box dimension.',
  },
] as const;
