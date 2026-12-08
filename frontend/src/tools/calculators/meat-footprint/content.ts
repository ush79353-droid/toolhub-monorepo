import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MEAT_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const MEAT_FOOTPRINT_FAQS = [
  {
    question: 'How big is a serving?',
    answer: 'Omni uses 0.085 kg (85 g) edible meat per serving.',
  },
  {
    question: 'What does “eat less” compare?',
    answer:
      'It subtracts your target weekly servings from current ones before applying LCA factors for the selected period.',
  },
] as const;
