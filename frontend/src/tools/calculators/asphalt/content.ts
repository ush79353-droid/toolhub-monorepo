import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ASPHALT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Asphalt Quantity' },
  { id: 'formula', label: 'Volume and Weight' },
  { id: 'faq', label: 'FAQ' },
];

export const ASPHALT_FAQS = [
  {
    question: 'How much asphalt for a 7×6 m driveway at 5 cm and 2,300 kg/m³?',
    answer:
      'Volume = 7 × 6 × 0.05 = 2.1 m³. Weight = 2.1 × 2300 = 4830 kg = 4.83 t.',
  },
] as const;
