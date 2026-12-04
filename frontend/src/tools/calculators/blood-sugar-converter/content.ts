import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BLOOD_SUGAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Converter?' },
  { id: 'formula', label: 'Conversion Formula' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const BLOOD_SUGAR_FAQS = [
  {
    question: 'How do I convert mmol/L to mg/dL?',
    answer:
      'Multiply by 18.018: mg/dL = mmol/L × 18.018. Example: 5.55 mmol/L ≈ 100 mg/dL.',
  },
  {
    question: 'Does this tool interpret my glucose level?',
    answer:
      'No. It only converts units. It does not diagnose hypoglycemia, hyperglycemia, or diabetes.',
  },
] as const;
