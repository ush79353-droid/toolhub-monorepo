import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MITER_ANGLE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Miter angle' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const MITER_ANGLE_FAQS = [
  {
    question: 'Miter angles for 10 cm and 15 cm boards at 120°?',
    answer:
      'Narrower board α ≈ 40.89°; wider board β ≈ 79.11°. Saw settings are |90° − miter|.',
  },
] as const;
