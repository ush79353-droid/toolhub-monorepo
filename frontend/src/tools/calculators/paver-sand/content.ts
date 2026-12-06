import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PAVER_SAND_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Paver Bedding Sand' },
  { id: 'formula', label: 'Volume and Weight Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PAVER_SAND_FAQS = [
  {
    question: 'Why is density 1602 kg/m³?',
    answer:
      'That is the Omni reference default for sand density. Adjust if your supplier quotes a different bulk density.',
  },
] as const;
