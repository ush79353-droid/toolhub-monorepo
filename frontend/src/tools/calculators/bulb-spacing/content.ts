import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BULB_SPACING_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BULB_SPACING_FAQS = [
  {
    question: 'Rectangular or triangular?',
    answer:
      'Rectangular aligns plants in straight rows. Triangular offsets alternate rows (row spacing ≈ 0.866 × plant spacing) and often fits more bulbs.',
  },
  {
    question: 'What does border mean?',
    answer:
      'Empty margin from each bed edge where no bulbs are planted. Usable size is length/width minus twice the border.',
  },
] as const;
