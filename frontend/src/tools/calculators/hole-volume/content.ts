import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOLE_VOLUME_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Hole volume' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HOLE_VOLUME_FAQS = [
  {
    question: 'Circular hole 10 cm radius and 50 cm deep?',
    answer:
      'V = π×10²×50 / 1e6 ≈ 0.015708 m³. With 2 posts and 7% waste: ≈ 0.033615 m³ of concrete.',
  },
] as const;
