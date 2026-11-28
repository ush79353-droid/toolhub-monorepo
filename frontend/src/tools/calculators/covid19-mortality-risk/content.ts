import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COVID_MORT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'COVID-19 Mortality Risk Calculator' },
  { id: 'source', label: 'China CDC February 2020 cohort' },
  { id: 'cfr', label: 'How CFR is shown' },
  { id: 'covid-mort-faq', label: 'Frequently Asked Questions' },
];

export const COVID_MORT_FAQS: readonly FAQItem[] = [
  {
    question: 'Does this predict my personal death risk today?',
    answer:
      'No. It reproduces published marginal case-fatality proportions from one early China CDC confirmed-case report. Strata are not multiplied into an individualized forecast.',
  },
  {
    question: 'How is CFR calculated?',
    answer:
      'Within each published row: CFR (%) = deaths ÷ confirmed cases × 100.',
  },
];
