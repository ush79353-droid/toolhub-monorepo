import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CATTLE_PER_ACRE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Stocking math' },
  { id: 'faq', label: 'FAQ' },
];

export const CATTLE_PER_ACRE_FAQS = [
  {
    question: 'What is an Animal Unit Month?',
    answer:
      '1 AUM is about 915 lb of forage — roughly one month of feed for a 1000 lb cow with calf (1 AU).',
  },
  {
    question: 'Why utilization rate?',
    answer:
      'Only part of standing forage should be grazed; 50% is a common planning default on the Omni tool.',
  },
] as const;
