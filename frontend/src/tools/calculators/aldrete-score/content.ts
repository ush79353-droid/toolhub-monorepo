import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ALDRETE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Aldrete Score?' },
  { id: 'categories', label: 'Scoring Categories' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const ALDRETE_FAQS = [
  {
    question: 'Is this the SpO₂-modified Aldrete score?',
    answer:
      'No. This tool implements the original 1970 color-based Aldrete & Kroulik form. It does not replace the color item with oxygen saturation.',
  },
  {
    question: 'Does a score of 9–10 authorize discharge?',
    answer:
      'No. A high score is often used as one readiness threshold in PACU protocols, but discharge decisions require institutional policy and clinical judgment. This calculator does not authorize discharge.',
  },
] as const;
