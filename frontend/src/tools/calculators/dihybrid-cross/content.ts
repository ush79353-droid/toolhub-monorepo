import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIHYBRID_CROSS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
];

export const DIHYBRID_CROSS_FAQS = [
  {
    question: 'Why are there 16 cells?',
    answer:
      'Each parent produces up to 4 gamete types for two genes; 4×4 combinations fill the Punnett square.',
  },
  {
    question: 'What does AaBb × AaBb give?',
    answer:
      'Classic 9:3:3:1 phenotypic ratio when both genes show complete dominance (A_B_, A_bb, aaB_, aabb).',
  },
] as const;
