import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Estimate' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_SIZE_FAQS = [
  {
    question: 'How is adult weight estimated?',
    answer:
      'Omni multiplies current weight by 52 ÷ age in weeks, then shows a ±10% band around that point estimate.',
  },
  {
    question: 'Does breed matter?',
    answer:
      'Yes — this is a rough growth rule of thumb. Breed and nutrition change outcomes; ask a veterinarian for guidance.',
  },
] as const;
