import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WALLPAPER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Wallpaper Do You Need?' },
  { id: 'formula', label: 'Area and Pattern Repeat Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WALLPAPER_FAQS = [
  {
    question: 'How many rolls of 6 × 1.5 m wallpaper for a 28 m² room?',
    answer:
      'You need 4 rolls. N = ceil(28 / (6 × 1.5)) = ceil(3.111…) = 4.',
  },
  {
    question: 'Should I buy extra wallpaper?',
    answer:
      'Add about 10% for fittings and trimming. Complex rooms may need a decorator’s takeoff.',
  },
] as const;
