import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GIR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What is glucose infusion rate?' },
  { id: 'formula', label: 'GIR formula' },
  { id: 'examples', label: 'Worked examples' },
  { id: 'gir-faq', label: 'Frequently Asked Questions' },
];

export const GIR_FAQS: readonly FAQItem[] = [
  {
    question: 'How is percent w/v converted?',
    answer:
      'Each percentage point of dextrose w/v equals 10 mg/mL (D10 = 100 mg/mL). GIR = Σ(10 × % × mL/hr) / (60 × kg).',
  },
  {
    question: 'Can I mix concentrations?',
    answer:
      'Yes. Choose mix mode and enter up to three dextrose streams; contributions are summed.',
  },
];
