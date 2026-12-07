import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_CYLINDER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Cylinders' },
  { id: 'formula', label: 'Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_CYLINDER_FAQS = [
  {
    question: 'Volume of ten 10×20 cm cylinders?',
    answer:
      'One cylinder ≈ π·5²·20 = 1,570.8 cm³; ten ≈ 15,708 cm³ before waste.',
  },
] as const;
