import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHILD_PUGH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Child–Pugh?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'classes', label: 'Classes' },
  { id: 'faq', label: 'FAQ' },
];

export const CHILD_PUGH_FAQS = [
  {
    question: 'How is the Child–Pugh score calculated?',
    answer:
      'Sum five domain scores (bilirubin, albumin, INR, ascites, encephalopathy), each 1–3 points. Totals 5–6, 7–9, and 10–15 map to classes A, B, and C.',
  },
  {
    question: 'Is INR the original Child–Pugh laboratory criterion?',
    answer:
      'No. The original score used prothrombin time; modern educational tools commonly use INR cutoffs as a modification.',
  },
] as const;
