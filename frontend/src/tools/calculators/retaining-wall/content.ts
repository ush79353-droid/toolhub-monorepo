import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RETAINING_WALL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Many Retaining Wall Blocks?' },
  { id: 'formula', label: 'Blocks, Cap, and Backfill' },
  { id: 'faq', label: 'FAQ' },
];

export const RETAINING_WALL_FAQS = [
  {
    question: 'How many blocks for a 3 m × 9 m wall with 25×38 cm blocks?',
    answer:
      'Rows = ceil(3/0.25) = 12, columns = ceil(9/0.38) = 24 → 288 wall blocks without a cap. With a cap: 264 wall + 24 caps. Backfill at 30 cm: 8.1 m³ ≈ 10,903 kg at 1346 kg/m³.',
  },
] as const;
