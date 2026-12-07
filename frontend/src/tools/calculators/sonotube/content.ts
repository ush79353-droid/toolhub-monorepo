import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SONOTUBE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Concrete for Sonotubes?' },
  { id: 'formula', label: 'Volume and Bags' },
  { id: 'faq', label: 'FAQ' },
];

export const SONOTUBE_FAQS = [
  {
    question: 'How many 25 kg bags for a 12″ × 1 m tube at 5% waste?',
    answer:
      'Volume ≈ 0.0730 m³ (≈ 0.0766 m³ with 5% waste). At 2,400 kg/m³ that is about 184 kg → 8 bags.',
  },
] as const;
