import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VACCINE_EFFICACY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'efficacy', label: 'What is efficacy?' },
  { id: 'how', label: 'How to use this calculator' },
  { id: 'limits', label: 'Historical scenario limits' },
  { id: 've-faq', label: 'FAQs' },
];

export const VACCINE_EFFICACY_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this a current COVID risk estimate?',
    answer:
      'No. It is a historical educational illustration of relative efficacy against serious complications under an “everyone infected” cohort assumption.',
  },
];
