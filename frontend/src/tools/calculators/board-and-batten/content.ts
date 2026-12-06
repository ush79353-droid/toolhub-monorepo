import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOARD_AND_BATTEN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is Board and Batten?' },
  { id: 'formula', label: 'How Counts Are Estimated' },
  { id: 'faq', label: 'FAQ' },
];

export const BOARD_AND_BATTEN_FAQS = [
  {
    question: 'How many battens do I need?',
    answer:
      'This worksheet uses battens = boards − 1 (covering interior seams). Covering both end seams would use boards + 1 instead.',
  },
  {
    question: 'Should I buy extra material?',
    answer:
      'Yes. Purchase a waste allowance beyond the calculated linear meters for cuts and mistakes.',
  },
] as const;
