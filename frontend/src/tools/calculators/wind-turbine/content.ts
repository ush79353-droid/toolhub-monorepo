import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WIND_TURBINE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WIND_TURBINE_FAQS = [
  {
    question: 'Why is real efficiency ~25.8% with defaults?',
    answer:
      'Omni stacks 30% turbine efficiency with wake, mechanical, electrical, and outage losses: ≈25.817%.',
  },
  {
    question: 'How is HAWT sweep area calculated?',
    answer:
      'Area = π × blade length² (blade length is the rotor radius in this model).',
  },
] as const;
