import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_WATER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Estimate' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_WATER_FAQS = [
  {
    question: 'How is daily water estimated?',
    answer:
      'Omni multiplies weight in kg by an activity factor: Low 40, Medium 50, or High 60 mL/kg.',
  },
  {
    question: 'Is this a veterinary prescription?',
    answer:
      'No — informational only. Confirm needs with a veterinarian, especially if your dog drinks much more or less than usual.',
  },
] as const;
