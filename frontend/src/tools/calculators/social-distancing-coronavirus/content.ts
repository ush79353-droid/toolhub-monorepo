import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOCIAL_DISTANCING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is COVID-19?' },
  { id: 'prevent', label: 'How social distancing helped' },
  { id: 'archive', label: 'Why this calculator is retired' },
  { id: 'sd-faq', label: 'FAQs' },
];

export const SOCIAL_DISTANCING_FAQS: readonly FAQItem[] = [
  {
    question: 'Can I still run social distancing calculations here?',
    answer:
      'No. Live distancing controls were retired after the acute pandemic period. Use the SIR Model educational calculator for epidemic dynamics instead.',
  },
];
