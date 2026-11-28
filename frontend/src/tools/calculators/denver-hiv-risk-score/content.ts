import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DENVER_HIV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Denver HIV Risk Score Calculator' },
  { id: 'why', label: 'Why use the Denver HIV Risk Score?' },
  { id: 'how', label: 'How the score is calculated' },
  { id: 'denver-hiv-faq', label: 'Frequently Asked Questions' },
];

export const DENVER_HIV_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this a diagnosis?',
    answer:
      'No. It is an educational screening prioritization score. Band prevalences are cohort screening rates, not a personal diagnosis.',
  },
  {
    question: 'Is race required?',
    answer:
      'No. Race/ethnicity is optional. Leaving it blank adds 0 points (same as White/Other in the published table).',
  },
];
