import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOMA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is HOMA-IR?' },
  { id: 'quicki', label: 'QUICKI' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const HOMA_FAQS = [
  {
    question: 'How is HOMA-IR calculated?',
    answer:
      'HOMA-IR = fasting glucose (mg/dL) × fasting insulin (µU/mL) ÷ 405. Using mmol/L glucose, divide by 22.5 instead of 405.',
  },
  {
    question: 'What is a normal HOMA-IR?',
    answer:
      'Cutoffs vary by assay and population. This tool does not diagnose insulin resistance — discuss results with a clinician.',
  },
] as const;
