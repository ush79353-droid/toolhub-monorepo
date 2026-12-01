import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PECARN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'criteria', label: 'What are the PECARN criteria for a head injury?' },
  { id: 'how', label: 'How to correctly use the PECARN calculator?' },
  { id: 'algorithm', label: 'PECARN score algorithm' },
  { id: 'pecarn-faq', label: 'FAQs' },
];

export const PECARN_FAQS: readonly FAQItem[] = [
  {
    question: 'Does age exactly 2 years use which tree?',
    answer: 'The ≥ 2 years decision tree.',
  },
  {
    question: 'Is CT mandatory for intermediate predictors?',
    answer:
      'No. Observation versus CT is a shared decision; the rule does not mandate CT for intermediate risk alone.',
  },
];
