import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EAG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is eAG?' },
  { id: 'formula', label: 'ADAG Formula' },
  { id: 'ranges', label: 'ADA Ranges' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const EAG_FAQS = [
  {
    question: 'What is estimated average glucose?',
    answer:
      'eAG translates an HbA1c percentage into an estimated average blood glucose over roughly the prior 2–3 months using the ADAG equation. It is not the same as a single fingerstick reading.',
  },
  {
    question: 'Does answering Yes to diabetes change the math?',
    answer:
      'No. The diabetes question only adjusts educational context copy. eAG always uses eAG (mg/dL) = 28.7 × HbA1c − 46.7.',
  },
] as const;
