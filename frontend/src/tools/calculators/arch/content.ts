import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ARCH_TOC: readonly TableOfContentsItem[] = [
  { id: 'circular', label: 'Circular Arch' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ARCH_FAQS = [
  {
    question: 'What is the rise of an arch?',
    answer:
      'Rise (sagitta) is the perpendicular distance from the chord (base) midpoint up to the arch curve.',
  },
  {
    question: 'Is this an elliptical arch?',
    answer:
      'This worksheet models a circular segment. Elliptical arches use different approximations and are not covered here.',
  },
] as const;
