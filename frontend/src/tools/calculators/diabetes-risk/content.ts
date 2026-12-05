import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIABETES_RISK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Risk Score?' },
  { id: 'formula', label: 'Stern Model' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const DIABETES_RISK_FAQS = [
  {
    question: 'Which populations does this model cover?',
    answer:
      'This page implements the Stern logistic model with Latin American / non-Hispanic white indicators as entered. Do not extend it to unsupported ethnic groups.',
  },
  {
    question: 'Is this an individual clinical prediction?',
    answer:
      'No. It is an educational population risk estimate and does not diagnose diabetes or authorize treatment.',
  },
] as const;
