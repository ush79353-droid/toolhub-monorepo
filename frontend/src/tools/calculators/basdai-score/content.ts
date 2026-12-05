import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BASDAI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is BASDAI?' },
  { id: 'formula', label: 'How BASDAI Is Calculated' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const BASDAI_FAQS = [
  {
    question: 'What is the BASDAI formula?',
    answer:
      'BASDAI = (Q1 + Q2 + Q3 + Q4 + (Q5 + Q6) / 2) / 5, where each Qi is a 0–10 rating for the past week. Q5 and Q6 (morning stiffness severity and duration) are averaged first.',
  },
  {
    question: 'Does a score ≥4 diagnose active disease?',
    answer:
      'No. A score of 4 or higher is commonly discussed in literature as suggesting higher disease activity, but BASDAI alone does not diagnose disease or authorize treatment changes.',
  },
] as const;
