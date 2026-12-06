import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SAAG_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is SAAG?' },
  { id: 'formula', label: 'Formula' },
  { id: 'cutoff', label: '1.1 g/dL Cutoff' },
  { id: 'faq', label: 'FAQ' },
];

export const SAAG_FAQS = [
  {
    question: 'What does a high SAAG mean?',
    answer:
      'SAAG ≥ 1.1 g/dL is commonly called a high gradient and is associated with portal hypertension among causes of ascites. Clinical correlation and further testing are still required.',
  },
  {
    question: 'Can SAAG be negative?',
    answer:
      'Yes, if ascitic albumin exceeds serum albumin (lab error, mistimed samples, or unusual physiology). This calculator preserves the signed difference.',
  },
] as const;
