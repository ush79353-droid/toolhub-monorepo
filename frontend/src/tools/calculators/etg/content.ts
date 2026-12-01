import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ETG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'EtG Calculator' },
  { id: 'what', label: 'What is EtG on a drug test?' },
  { id: 'why-unavailable', label: 'Why estimates are unavailable' },
  { id: 'etg-faq', label: 'Frequently Asked Questions' },
];

export const ETG_FAQS: readonly FAQItem[] = [
  {
    question: 'Why doesn’t this tool print ng/mL from my drinks?',
    answer:
      'Blood-alcohol formulas do not predict urinary EtG. Peak EtG after a drink count is highly variable; inventing coefficients would be false precision.',
  },
  {
    question: 'What about “time to 0 ng/mL”?',
    answer:
      'First-order decay never reaches exact zero in finite time. Labs report against an assay cutoff (often 500 ng/mL).',
  },
];
