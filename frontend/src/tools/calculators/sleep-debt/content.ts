import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is sleep debt?' },
  { id: 'how-to', label: 'How to calculate' },
  { id: 'risk-table', label: 'Sleep duration & mortality' },
  { id: 'faq', label: 'FAQ' },
];

export const SD_FAQS = [
  {
    question: 'What is sleep debt?',
    answer:
      'Sleep debt (sleep deficit) is how much less sleep you got than you needed over a period — here, one week versus your desired nightly sleep × 7.',
  },
  {
    question: 'How much sleep do adults typically need?',
    answer:
      'Many adults aim for about 7–7.5 hours per night (about 49–52.5 hours per week). Individual needs vary; this tool does not prescribe a medical target.',
  },
  {
    question: 'Does a negative debt mean surplus?',
    answer:
      'Yes. If weekly sleep exceeds your desired weekly total, the signed debt is negative and we label it as surplus. We do not clamp the value to zero.',
  },
] as const;
