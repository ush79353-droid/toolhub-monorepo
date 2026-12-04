import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FREE_T_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'Free vs Bioavailable' },
  { id: 'vermeulen', label: 'Vermeulen Model' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const FREE_T_FAQS = [
  {
    question: 'Is calculated free testosterone the same as a lab free-T assay?',
    answer:
      'No. This tool uses the Vermeulen mass-action estimate from total testosterone, SHBG, and albumin. Direct assays can differ. Discuss results with a clinician.',
  },
  {
    question: 'What is bioavailable testosterone?',
    answer:
      'Bioavailable (CBAT) testosterone is free testosterone plus albumin-bound testosterone (weakly bound), estimated as N × free T in the Vermeulen model.',
  },
] as const;
