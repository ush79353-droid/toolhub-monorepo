import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLYWOOD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Plywood Coverage' },
  { id: 'formula', label: 'Sheet Count Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PLYWOOD_FAQS = [
  {
    question: 'Why round up sheets?',
    answer:
      'You buy whole sheets. The calculator ceilings the waste-adjusted area divided by sheet area so purchase quantity is never fractional.',
  },
  {
    question: 'Whole-sheet vs area-based cost?',
    answer:
      'Area-based cost prices only the needed area with waste. Whole-sheet cost prices the purchased area after rounding up to full sheets.',
  },
] as const;
