import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIDENS_VACCINE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: "Biden's Vaccine Plan Calculator" },
  { id: 'archive', label: 'Why this calculator is archived' },
  { id: 'context', label: 'Historical U.S. vaccination goals' },
  { id: 'bidens-vaccine-faq', label: 'Frequently Asked Questions' },
];

export const BIDENS_VACCINE_FAQS: readonly FAQItem[] = [
  {
    question: 'Can I still run the vaccination-plan math?',
    answer:
      'No. The reference tool retired live calculations after the initial manufacturing phase. This page keeps the archival notice and historical context only.',
  },
  {
    question: 'What goal does the article describe?',
    answer:
      'Early-2021 U.S. public communications aimed to vaccinate a large share of adults (commonly framed around ≥70% of adults with at least one dose by Independence Day), after a rapid manufacturing and dosing ramp.',
  },
];
