import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VINYL_SIDING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Vinyl Siding Materials' },
  { id: 'formula', label: 'Area, Panels, and Trim' },
  { id: 'faq', label: 'FAQ' },
];

export const VINYL_SIDING_FAQS = [
  {
    question: 'How many vinyl panels for a plain wall with 10% waste?',
    answer:
      'Net area = height × width. Multiply by 1.10 for waste, then divide by panel area and round up.',
  },
] as const;
