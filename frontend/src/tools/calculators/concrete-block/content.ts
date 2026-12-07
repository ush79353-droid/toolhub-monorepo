import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_BLOCK_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Block Walls' },
  { id: 'formula', label: 'Block Count' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_BLOCK_FAQS = [
  {
    question: 'How many 16×8 in blocks for a 10×50 ft wall?',
    answer:
      'Wall 500 ft²; block 128 in²; 72,000/128 = 562.5 → 563 blocks (Omni).',
  },
] as const;
