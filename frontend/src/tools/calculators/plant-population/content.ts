import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLANT_POPULATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PLANT_POPULATION_FAQS = [
  {
    question: 'How is population calculated?',
    answer:
      'Omni uses population = field area × plants/stand ÷ ((plant spacing + walkway) × row spacing), with spacings in metres.',
  },
  {
    question: 'What does /ac mean?',
    answer:
      'Plant population per acre is total plants divided by field area expressed in acres.',
  },
] as const;
