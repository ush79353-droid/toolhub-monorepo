import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROAD_BASE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Road base' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROAD_BASE_FAQS = [
  {
    question: 'How much does a yard of road base weigh?',
    answer:
      'About 1.09 t at Omni’s default 1,430 kg/m³ (using 0.76 m³ per cubic yard).',
  },
] as const;
