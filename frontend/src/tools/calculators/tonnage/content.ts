import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TONNAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Aggregate Tonnage' },
  { id: 'formula', label: 'Volume × Unit Weight' },
  { id: 'faq', label: 'FAQ' },
];

export const TONNAGE_FAQS = [
  {
    question: 'How do I calculate tonnage of aggregates?',
    answer:
      'Volume = area × depth. Tonnage (t) = volume (m³) × unit weight (kg/m³) × 0.001.',
  },
] as const;
