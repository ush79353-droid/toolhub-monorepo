import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sr-linear', label: 'Are streaming royalties really linear?' },
  { id: 'sr-distribution', label: 'Royalty distribution' },
  { id: 'sr-platforms', label: 'Streaming platform comparison' },
  { id: 'sr-streams', label: 'Listening time and stream count' },
  { id: 'sr-revenue', label: 'Estimating artist revenue' },
];

export const SR_FAQS: readonly FAQItem[] = [
  {
    question: 'Is the per-stream rate official?',
    answer:
      'No. Rates in this calculator are illustrative mid-range assumptions for education. Platforms do not publish a single fixed artist payout, and real receipts depend on many contract factors.',
  },
  {
    question: 'Why use 226.93 seconds as song length?',
    answer:
      'That average track duration comes from the reference research cited for this tool. Changing the average length changes estimated stream counts for the same listening time.',
  },
];
