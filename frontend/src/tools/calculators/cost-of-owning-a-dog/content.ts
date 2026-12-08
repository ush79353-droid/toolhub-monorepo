import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COST_OF_OWNING_A_DOG_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const COST_OF_OWNING_A_DOG_FAQS = [
  {
    question: 'What does the total include?',
    answer:
      'Medical, food, grooming (service × visits), and equipment — summed in PKR.',
  },
  {
    question: 'Why do defaults change with dog size?',
    answer:
      'Size presets adjust kibble, grooming service, bedding, and crate example amounts from Omni.',
  },
] as const;
