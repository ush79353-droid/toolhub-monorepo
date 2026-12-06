import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FRAILTY_INDEX_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is the frailty index?' },
  { id: 'formula', label: 'Formula' },
  { id: 'other-methods', label: 'Other frailty methods' },
  { id: 'faq', label: 'FAQ' },
];

export const FRAILTY_INDEX_FAQS = [
  {
    question: 'How do I calculate the frailty index?',
    answer:
      'Divide health deficits present by health deficits measured: FI = present ÷ measured. The result is between 0 and 1 and can be shown as a percentage (for example, 5 of 40 → 0.125, or 12.5%).',
  },
  {
    question: 'Is this the same as the Clinical Frailty Scale?',
    answer:
      'No. The frailty index is a cumulative deficit ratio across many health variables. The Clinical Frailty Scale uses nine pictorial stages, and the Fried phenotype uses five physical criteria — each is a different assessment approach.',
  },
  {
    question: 'How many deficits should be included?',
    answer:
      'Rockwood-style indexes typically use 30–40 variables that each map to a score between 0 and 1, cover multiple organ systems, and are assessed consistently within a study. This calculator accepts your present and measured counts or a published 40-item sample list for teaching.',
  },
] as const;