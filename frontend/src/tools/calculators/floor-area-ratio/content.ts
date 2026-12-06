import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLOOR_AREA_RATIO_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is Floor Area Ratio?' },
  { id: 'formula', label: 'FAR, OSR, and Loading Factor' },
  { id: 'faq', label: 'FAQ' },
];

export const FLOOR_AREA_RATIO_FAQS = [
  {
    question: 'How is FAR / FSI calculated?',
    answer:
      'FAR (or FSI) = total built-up area ÷ total land (plot) area. Total built-up area = per-unit built-up area × number of units.',
  },
  {
    question: 'What is the loading factor?',
    answer:
      'Omni defines super built-up = (1 + loading factor) × carpet area. With common area shared across units, super built-up = built-up + common/units, then LF = super/carpet − 1.',
  },
] as const;
