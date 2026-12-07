import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CATCULATOR_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
];

export const CATCULATOR_FAQS = [
  {
    question: 'Is this a real personality test?',
    answer:
      'No — it is a humorous mapping of five lifestyle answers onto playful cat types. Not psychologically validated.',
  },
  {
    question: 'How are percentages calculated?',
    answer:
      'Each answer adds one point to a trait; percent = points ÷ 5 × 100. The highest trait is your primary cat type.',
  },
] as const;
