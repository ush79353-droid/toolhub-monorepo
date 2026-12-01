import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COVID_VAX_PROD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'COVID-19 Vaccine Production Calculator' },
  { id: 'archive', label: 'Why this calculator is archived' },
  { id: 'context', label: 'Historical manufacturing context' },
  { id: 'covid-vax-prod-faq', label: 'Frequently Asked Questions' },
];

export const COVID_VAX_PROD_FAQS: readonly FAQItem[] = [
  {
    question: 'Can I still run production forecasts?',
    answer:
      'No. Live manufacturing and supply calculations were retired after the initial vaccination phase. This page keeps the archival notice and historical article context.',
  },
];
