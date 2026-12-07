import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROUND_POOL_VOLUME_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Round pool volume' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROUND_POOL_VOLUME_FAQS = [
  {
    question: 'How many gallons in a 24 ft round pool 4 ft deep?',
    answer: 'About 13,540 US gallons (Omni FAQ for a flat-bottom cylinder).',
  },
] as const;
