import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FISH_OIL_CATS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FISH_OIL_CATS_FAQS = [
  {
    question: 'What does the 40 mg/kg dose represent?',
    answer:
      'Omni’s teaching rate for combined EPA+DHA fish-oil omega-3s per kilogram of body weight — not a prescription.',
  },
  {
    question: 'Can I use human fish oil for cats?',
    answer:
      'Only products without xylitol or unsafe additives, and only after a veterinarian confirms the EPA/DHA amount and dose.',
  },
] as const;
