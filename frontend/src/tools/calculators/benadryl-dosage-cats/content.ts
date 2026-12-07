import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BENADRYL_CATS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dose math' },
  { id: 'faq', label: 'FAQ' },
];

export const BENADRYL_CATS_FAQS = [
  {
    question: 'How much Benadryl for a 7 lb cat?',
    answer:
      'About 7 mg at the common 1 mg per pound teaching rate — only if a veterinarian approves.',
  },
  {
    question: 'Is a 25 mg tablet safe?',
    answer:
      'Only if the cat weighs about 25 lb at 1 mg/lb. Smaller cats need a fraction or liquid — ask a vet; do not assume tablet splitting is safe.',
  },
] as const;
