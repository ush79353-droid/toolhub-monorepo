import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is the Warsaw method?' },
  { id: 'how-to', label: 'How to calculate' },
  { id: 'faq', label: 'FAQ' },
];

export const WM_FAQS = [
  {
    question: 'How do you calculate FPUs?',
    answer:
      'FPU = (fat grams × 9 + protein grams × 4) / 100. One FPU equals 100 kcal from fat and protein.',
  },
  {
    question: 'How long is the extended bolus?',
    answer:
      'Sourced lookup: 1 FPU over 3 h, 2 over 4 h, 3 over 5 h, 4 over 8 h. We do not invent durations outside that table.',
  },
] as const;
