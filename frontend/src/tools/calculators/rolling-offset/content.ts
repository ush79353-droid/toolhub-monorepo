import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROLLING_OFFSET_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is a Rolling Offset?' },
  { id: 'formula', label: 'True Offset, Travel, and Run' },
  { id: 'faq', label: 'FAQ' },
];

export const ROLLING_OFFSET_FAQS = [
  {
    question: 'How do I do a 45° rolling offset of 100 cm × 50 cm?',
    answer:
      'True offset ≈ 111.80 cm. Travel ≈ 158.11 cm. Run ≈ 111.80 cm (equal to true offset at 45°).',
  },
] as const;
