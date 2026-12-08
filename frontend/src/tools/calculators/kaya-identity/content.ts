import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const KAYA_IDENTITY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const KAYA_IDENTITY_FAQS = [
  {
    question: 'What does the Kaya identity show?',
    answer:
      'It factors CO₂ emissions into population, affluence (GDP/person), energy intensity, and carbon intensity of energy.',
  },
  {
    question: 'Are the defaults current world totals?',
    answer:
      'They are Omni’s published illustrative defaults — replace them with your year/region dataset when comparing scenarios.',
  },
] as const;
