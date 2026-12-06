import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_POST_DEPTH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Fence Post Depth' },
  { id: 'formula', label: 'Depth and Length Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_POST_DEPTH_FAQS = [
  {
    question: 'How deep for a 6 ft fence at ratio 0.33?',
    answer: 'Depth ≈ 1.98 ft and post length ≈ 7.98 ft.',
  },
] as const;
