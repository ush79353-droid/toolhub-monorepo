import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOILER_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'need', label: 'What Size Do I Need?' },
  { id: 'types', label: 'Boiler Types' },
  { id: 'faq', label: 'FAQ' },
];

export const BOILER_SIZE_FAQS = [
  {
    question: 'What combi size for a 3-bed / 2-bath modern house?',
    answer:
      'A well-insulated (2000+) 3-bedroom, 2-bathroom home is about 18–19 kW minimum on this worksheet. Choose a slightly larger unit.',
  },
  {
    question: 'Is this a heat-loss calculation?',
    answer:
      'No. This is a preliminary room-count estimate. A qualified installer should run a full heat-loss survey before specifying equipment.',
  },
] as const;
