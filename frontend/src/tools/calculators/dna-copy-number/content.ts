import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DNA_COPY_NUMBER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DNA_COPY_NUMBER_FAQS = [
  {
    question: 'How are DNA copies calculated?',
    answer:
      'copies/µL = (concentration_ng/µL × Avogadro) ÷ (length_bp × 10⁹ × base weight Da).',
  },
  {
    question: 'How does the PCR section work?',
    answer:
      'With ideal 100% efficiency, copies after n cycles = initial copies × 2ⁿ.',
  },
] as const;
