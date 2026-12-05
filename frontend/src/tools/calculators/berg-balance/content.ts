import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BERG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Berg Balance Scale?' },
  { id: 'scoring', label: 'How to Score' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const BERG_FAQS = [
  {
    question: 'What is the maximum Berg score?',
    answer:
      '56 points — fourteen tasks scored 0–4 each. Higher totals indicate better balance performance.',
  },
  {
    question: 'Do the fall-risk bands diagnose fall risk?',
    answer:
      'No. Bands such as 41–56 / 21–40 / 0–20 are commonly discussed educational ranges and vary by population. They do not authorize clinical decisions alone.',
  },
] as const;
