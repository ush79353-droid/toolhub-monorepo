import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LRINEC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What is the LRINEC score?' },
  { id: 'scoring', label: 'LRINEC laboratory bands' },
  { id: 'limits', label: 'Limitations and rule-out sensitivity' },
  { id: 'lrinec-faq', label: 'Frequently Asked Questions' },
];

export const LRINEC_FAQS: readonly FAQItem[] = [
  {
    question: 'Does a low LRINEC rule out necrotizing fasciitis?',
    answer:
      'No. LRINEC has limited sensitivity as a rule-out tool. Clinical suspicion still warrants urgent evaluation.',
  },
  {
    question: 'What units does Wong et al. use?',
    answer:
      'CRP mg/L, WBC ×10⁹/L, hemoglobin g/dL, sodium mmol/L (threshold 135), creatinine mg/dL (1.6), glucose mg/dL (180).',
  },
];
