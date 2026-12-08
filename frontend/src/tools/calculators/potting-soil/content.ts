import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POTTING_SOIL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const POTTING_SOIL_FAQS = [
  {
    question: 'How do I convert cm³ to litres?',
    answer: 'Divide cubic centimetres by 1,000. The calculator shows litres directly.',
  },
  {
    question: 'Does Round use diameter or radius?',
    answer:
      'Diameter. Omni uses V = π × (diameter/2)² × depth × quantity.',
  },
] as const;
