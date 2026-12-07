import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOLT_CIRCLE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Bolt Circle' },
  { id: 'formula', label: 'Coordinates' },
  { id: 'faq', label: 'FAQ' },
];

export const BOLT_CIRCLE_FAQS = [
  {
    question: 'Where are 5 holes on a 50 mm radius with A = 0°?',
    answer:
      'Angles 0°, 72°, 144°, 216°, 288°. First hole at (50, 0) mm; second ≈ (15.451, 47.553) mm.',
  },
] as const;
