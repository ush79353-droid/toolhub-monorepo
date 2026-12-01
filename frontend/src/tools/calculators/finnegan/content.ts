import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FINNEGAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'introduction',
    label: 'What is the neonatal abstinence syndrome scoring system for?',
  },
  { id: 'management', label: 'Baby withdrawal score use and management' },
  { id: 'how-to-use', label: 'How to use the Finnegan score calculator?' },
  { id: 'interpretation', label: 'Finnegan score interpretation' },
  { id: 'treatment', label: 'Neonatal abstinence syndrome treatment' },
  { id: 'finnegan-faq', label: 'Frequently Asked Questions' },
];

export const FINNEGAN_FAQS: readonly FAQItem[] = [
  {
    question: 'Does one Finnegan score start medication?',
    answer:
      'No. This calculator sums one assessment. Published protocols discuss serial-score thresholds; treatment decisions belong to the clinical team.',
  },
  {
    question: 'Why are disturbed and undisturbed tremors scored differently?',
    answer:
      'In the classic Finnegan chart, tremors when undisturbed score higher than the same severity when only seen after disturbance.',
  },
];
