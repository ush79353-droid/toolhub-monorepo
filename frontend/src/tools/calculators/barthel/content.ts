import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BARTHEL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Barthel Index?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const BARTHEL_FAQS = [
  {
    question: 'How is the Barthel Index scored?',
    answer:
      'Ten ADL items are observed and scored with classic point options (often 0, 5, and 10; transfers and mobility can include 15). The scores sum to 0–100.',
  },
  {
    question: 'What does a Barthel score of 100 mean?',
    answer:
      'On many educational interpretation tables, 100 indicates independence across the scored items. Lower totals reflect greater dependence. Bands and labels vary by source — use your local protocol.',
  },
] as const;