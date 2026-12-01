import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SAPS_II_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How SAPS II works' },
  { id: 'mortality', label: 'Mortality risk interpretation' },
  { id: 'saps-faq', label: 'FAQs' },
];

export const SAPS_II_FAQS: readonly FAQItem[] = [
  {
    question: 'What mortality equation is used?',
    answer:
      'logit = −7.7631 + 0.0737×S + 0.9971×ln(S+1); mortality = e^logit/(1+e^logit) (Le Gall 1993).',
  },
];
