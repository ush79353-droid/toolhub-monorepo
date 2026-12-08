import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_SPACING_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_SPACING_FAQS = [
  {
    question: 'How is population counted?',
    answer:
      'floor(length ÷ spacing) × floor(width ÷ spacing) on a square grid.',
  },
  {
    question: 'Are spacings exact?',
    answer:
      'Omni species presets are typical feet values converted to meters — adjust for your site.',
  },
] as const;
