import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ANIMAL_MORTALITY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const ANIMAL_MORTALITY_FAQS = [
  {
    question: 'How are deaths counted?',
    answer:
      'Deaths = opening stock + newborns − animals sold − closing stock. That balance is the period mortality count.',
  },
  {
    question: 'What is cumulative mortality here?',
    answer:
      'Omni defines cumulative mortality as deaths ÷ closing stock (a ratio, not a percent). Case mortality is disease deaths ÷ cases × 100%.',
  },
] as const;
