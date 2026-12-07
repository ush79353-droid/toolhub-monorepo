import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COUNTERSINK_DEPTH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Countersink Depth' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const COUNTERSINK_DEPTH_FAQS = [
  {
    question: 'Depth for 500 cm diameter at 36° included angle?',
    answer: 'depth = (500/2)/tan(18°) ≈ 769.4 cm (Omni mm example scaled).',
  },
] as const;
