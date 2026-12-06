import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MELD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is MELD?' },
  { id: 'formulas', label: 'Formulas' },
  { id: 'scope', label: 'Legacy Scope' },
  { id: 'faq', label: 'FAQ' },
];

export const MELD_FAQS = [
  {
    question: 'Is this the current US transplant allocation score?',
    answer:
      'No. This page implements the legacy original MELD and 2016 MELD-Na educational formulas. Current US allocation uses OPTN MELD 3.0 and related policy.',
  },
  {
    question: 'What do the mortality percentages mean?',
    answer:
      'They are historical band lookups associated with score ranges on the reference educational page — not individualized 90-day predictions.',
  },
] as const;
