import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MAX_VACCINE_IMMUNITY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'types', label: 'Types of vaccines' },
  { id: 'calendars', label: 'Post-vaccination immunity calendars' },
  { id: 'how-to', label: 'How to use the post-vaccine immunity calculator?' },
  { id: 'mvi-faq', label: 'FAQs' },
];

export const MAX_VACCINE_IMMUNITY_FAQS: readonly FAQItem[] = [
  {
    question: 'When is estimated maximum immunity for Pfizer on schedule?',
    answer:
      'Dose 2 is 21 days after dose 1; estimated max immunity is 14 days after dose 2 (day 35 from dose 1) under the historical CDC ≥14-day framing.',
  },
  {
    question: 'Is the date a guarantee?',
    answer:
      'No. It is an estimated date from historical primary-series assumptions. Individual response, boosters, and variants are not modeled.',
  },
];
