import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VLDL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is VLDL?' },
  { id: 'formulas', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const VLDL_FAQS = [
  {
    question: 'How is Friedewald VLDL calculated?',
    answer:
      'In mg/dL, VLDL-C ≈ triglycerides ÷ 5. Caution when triglycerides exceed 400 mg/dL.',
  },
  {
    question: 'What is the Wilson correction?',
    answer:
      'Wilson et al. (1985) estimate VLDL-C ≈ 0.166 × triglycerides (mg/dL) for hyperlipidemia. Caution remains above about 1000 mg/dL.',
  },
] as const;
