import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CEMENT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Cement Batching' },
  { id: 'formula', label: 'Dry Volume and Mix Parts' },
  { id: 'faq', label: 'FAQ' },
];

export const CEMENT_FAQS = [
  {
    question: 'How much cement for a 0.008 m³ cube at 1:5:10 with dry factor 1.54?',
    answer:
      'Dry = 0.008 × 1.54 = 0.01232 m³. Cement share 1/16 → 0.00077 m³ (Omni sample, before waste).',
  },
] as const;
