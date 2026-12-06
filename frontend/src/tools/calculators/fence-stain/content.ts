import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_STAIN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Fence Stain?' },
  { id: 'formula', label: 'Area and Coverage Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_STAIN_FAQS = [
  {
    question: 'How much stain for a box fence?',
    answer:
      'Multiply the measured face area by 1.5 to account for overlapping boards, then apply sides and coats.',
  },
] as const;
