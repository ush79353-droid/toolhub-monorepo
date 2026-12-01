import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MASK_VS_NO_MASK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'science', label: 'Science behind face masks' },
  { id: 'types', label: 'Types of masks' },
  { id: 'how-it-works', label: 'How the calculator works' },
  { id: 'myths', label: 'Myths' },
  { id: 'mask-faq', label: 'FAQs' },
];

export const MASK_VS_NO_MASK_FAQS: readonly FAQItem[] = [
  {
    question: 'Does Re = 0.1 with cotton and 100% adoption?',
    answer:
      'Yes under this educational model: Re = R0 × (1 − p × ε)² with R0=2.5, p=1, ε=0.8 → 0.1. That is a modeled scenario, not a measured outbreak outcome.',
  },
  {
    question: 'Why do zero adoption and zero efficacy look the same?',
    answer:
      'Both leave Re = R0, so the with-mask and without-mask cumulative curves coincide — a required acceptance check for this tool.',
  },
];
