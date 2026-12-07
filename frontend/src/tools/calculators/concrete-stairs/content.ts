import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_STAIRS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Stairs' },
  { id: 'formula', label: 'Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_STAIRS_FAQS = [
  {
    question: 'Omni example: 4 steps, 25×20 cm, throat 10 cm, width 100 cm?',
    answer: 'About 228,008 cm³ ≈ 0.228 m³ before wastage.',
  },
] as const;
