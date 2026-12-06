import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PAINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Paint Do You Need?' },
  { id: 'formula', label: 'Wall Area and Coverage Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PAINT_FAQS = [
  {
    question: 'Is the ceiling included?',
    answer:
      'This estimator paints the four walls only (2×(L+W)×H) and subtracts doors and windows. Add ceiling area separately if needed.',
  },
] as const;
