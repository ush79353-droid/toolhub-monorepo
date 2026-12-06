import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LOG_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Log Weight' },
  { id: 'formula', label: "Huber's Formula" },
  { id: 'faq', label: 'FAQ' },
];

export const LOG_WEIGHT_FAQS = [
  {
    question: 'What is green weight?',
    answer:
      'Green weight is the mass of freshly cut wood with high moisture. Omni densities are green values, not kiln-dry.',
  },
] as const;
