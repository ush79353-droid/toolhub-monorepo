import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DUDIT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'DUDIT Calculator' },
  { id: 'what', label: 'What is the DUDIT?' },
  { id: 'how', label: 'How does the DUDIT calculator work?' },
  { id: 'dudit-faq', label: 'Frequently Asked Questions' },
];

export const DUDIT_FAQS: readonly FAQItem[] = [
  {
    question: 'Is a positive screen a diagnosis?',
    answer:
      'No. DUDIT is an educational screening instrument. Scores at or above sex-specific cuts suggest further clinical assessment — not a diagnosis.',
  },
  {
    question: 'Must every item be answered?',
    answer:
      'Yes. Leaving a dropdown on “Select” is not the same as choosing Never / No (0 points).',
  },
];
