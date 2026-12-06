import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIPE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Pipe Weight' },
  { id: 'formula', label: 'Hollow Cylinder Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const PIPE_WEIGHT_FAQS = [
  {
    question: 'How do I calculate the weight of a pipe?',
    answer:
      'Find hollow-cylinder volume from outer and inner diameters, multiply by material density. Mild steel uses 7.88 g/cm³ in this tool.',
  },
] as const;
