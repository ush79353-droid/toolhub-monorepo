import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FSS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the FSS?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'threshold', label: 'Threshold Context' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const FSS_FAQS = [
  {
    question: 'How is the Fatigue Severity Scale scored?',
    answer:
      'Each of nine statements is rated 1–7. The global FSS score is the mean (sum ÷ 9), ranging from 1 to 7. This tool also shows the raw total (9–63).',
  },
  {
    question: 'What does a score of 4 mean?',
    answer:
      'A mean ≥ 4 (total ≥ 36) is commonly cited as suggesting clinically significant fatigue in FSS research populations. It is educational context only — not a diagnosis.',
  },
] as const;
