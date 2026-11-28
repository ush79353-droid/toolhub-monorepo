import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NNT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-use', label: 'How to use the NNT calculator?' },
  { id: 'how-calc', label: 'How to calculate NNT?' },
  { id: 'nnh', label: 'Number needed to harm formula' },
  { id: 'arr', label: 'Absolute risk reduction calculation' },
  { id: 'nnt-faq', label: 'FAQs' },
];

export const NNT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is NNT for 20% vs 10%?',
    answer:
      'ARR is 10 percentage points (0.10 as a fraction). NNT = ceil(1/0.10) = 10.',
  },
  {
    question: 'When is NNH used?',
    answer:
      'When the experimental risk is higher than control, the absolute difference is harm; NNH = ceil(1/|ARR|).',
  },
];
