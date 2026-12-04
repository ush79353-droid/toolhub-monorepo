import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUICKI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is QUICKI?' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const QUICKI_FAQS = [
  {
    question: 'How is QUICKI calculated?',
    answer:
      'QUICKI = 1 / (log₁₀ fasting insulin in µU/mL + log₁₀ fasting glucose in mg/dL). Higher values generally indicate greater insulin sensitivity.',
  },
] as const;
