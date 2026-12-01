import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MEWS_SCORE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is a MEWS score?' },
  { id: 'meaning', label: 'MEWS score meaning' },
  { id: 'how', label: 'How to calculate the MEWS score?' },
  { id: 'mews-faq', label: 'FAQs' },
];

export const MEWS_SCORE_FAQS: readonly FAQItem[] = [
  {
    question: 'Which MEWS edition is this?',
    answer:
      'Gardner-Thorpe et al. surgical six-parameter MEWS with urine output (Ann R Coll Surg Engl 2006 Table 1). It is not Subbe’s five-parameter medical MEWS and not NEWS2.',
  },
  {
    question: 'Do normal vitals score zero?',
    answer:
      'Yes. Example SBP 120, HR 80, temp 37 °C, RR 12, normal urine, Alert → total 0. Changing AVPU to Voice raises the total by 1.',
  },
];
