import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DRY_MATTER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Conversion' },
  { id: 'faq', label: 'FAQ' },
];

export const DRY_MATTER_FAQS = [
  {
    question: 'How is dry-matter nutrient % calculated?',
    answer:
      'Omni uses as-fed % × 100 ÷ (100 − moisture %). “Others” is the remainder of the as-fed label to 100%.',
  },
  {
    question: 'Why convert to dry matter?',
    answer:
      'Moisture dilutes as-fed percentages. Dry-matter values let you compare wet and dry foods more fairly.',
  },
] as const;
