import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_QOL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to score' },
  { id: 'bands', label: 'Score bands' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_QOL_FAQS = [
  {
    question: 'What do the score bands mean?',
    answer:
      '≤35 not acceptable; 36–69 acceptable; 70 excellent on the Omni/Villalobos table — always discuss with a vet.',
  },
  {
    question: 'Does a low score mean euthanasia?',
    answer:
      'No calculator decides that. Use the score only as a conversation starter with your veterinary team.',
  },
] as const;
