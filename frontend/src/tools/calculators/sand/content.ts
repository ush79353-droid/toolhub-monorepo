import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SAND_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Sand Do I Need?' },
  { id: 'formula', label: 'Volume and Weight' },
  { id: 'faq', label: 'FAQ' },
];

export const SAND_FAQS = [
  {
    question: 'How much does a cubic metre of sand weigh?',
    answer:
      'About 1,601.95 kg using Omni’s default density. One tonne fills roughly 0.624 m³.',
  },
] as const;
