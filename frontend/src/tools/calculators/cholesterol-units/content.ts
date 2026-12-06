import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHOL_UNITS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Converter?' },
  { id: 'factors', label: 'Conversion Factors' },
  { id: 'faq', label: 'FAQ' },
];

export const CHOL_UNITS_FAQS = [
  {
    question: 'What factor converts cholesterol mg/dL to mmol/L?',
    answer:
      'mmol/L = mg/dL ÷ 38.67 (and the reverse × 38.67) for total, HDL, or LDL cholesterol (NCBI Bookshelf NBK83505).',
  },
  {
    question: 'Are triglycerides converted the same way?',
    answer:
      'No. Triglycerides use ÷ 88.57 (mg/dL → mmol/L). Do not use the cholesterol factor for triglycerides.',
  },
] as const;
