import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOIL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SOIL_FAQS = [
  {
    question: 'How is soil weight calculated?',
    answer:
      'Weight (tonnes) = density (kg/m³) × volume (m³) ÷ 1000.',
  },
  {
    question: 'Can I enter both price types?',
    answer:
      'Choose either PKR per m³ or PKR per tonne so cost is not double-counted.',
  },
] as const;
