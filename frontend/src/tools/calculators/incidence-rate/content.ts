import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const INCIDENCE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Incidence definition & morbidity definition' },
  { id: 'formula', label: 'Incidence rate formula: How to calculate incidence rate' },
  { id: 'epidemiology', label: 'What is epidemiology?' },
  { id: 'calculator', label: 'Incidence rate calculator' },
  { id: 'example', label: 'What is incidence rate? An example.' },
  { id: 'incidence-faq', label: 'Frequently Asked Questions' },
];

export const INCIDENCE_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this person-time incidence?',
    answer:
      'No. This tool computes cumulative incidence over a period (cases / population), then scales per K people. Person-time incidence density uses cases / person-time.',
  },
  {
    question: 'What if population at risk is zero?',
    answer: 'The rate is undefined; the calculator shows an unavailable state.',
  },
];
