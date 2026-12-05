import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const A1C_HEMOGLOBIN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is A1c?' },
  { id: 'formula', label: 'How to Calculate A1c to Average Blood Sugar' },
  { id: 'ranges', label: 'Normal A1c Range' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const A1C_HEMOGLOBIN_FAQS = [
  {
    question: 'What does eAG mean?',
    answer:
      'Estimated average glucose (eAG) translates an HbA1c percentage into an approximate mean glucose over roughly the prior 2–3 months using the ADAG equation. It is an estimate, not a continuous glucose monitor reading.',
  },
  {
    question: 'Can this calculator diagnose diabetes?',
    answer:
      'No. ADA category bands shown here are educational cut-points for HbA1c. Diagnosis requires clinical evaluation and appropriate laboratory testing.',
  },
] as const;
