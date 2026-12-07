import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GROUT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Grout' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GROUT_FAQS = [
  {
    question: 'How is grout volume calculated?',
    answer:
      'R = (l×w)/((l+g)×(w+g)). Grout area = A×(1−R). Volume = grout area × gap depth. Bags use 1,600 kg/m³ and 50% dry material by default.',
  },
] as const;
