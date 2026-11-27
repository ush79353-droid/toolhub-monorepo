import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ADJUSTED_AGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Adjusted Age Calculator' },
  {
    id: 'why',
    label: 'Why do we need the adjusted age calculator for prematurity?',
  },
  { id: 'how-to', label: 'How to use the adjusted age calculator?' },
  { id: 'how-calc', label: 'How to calculate the preemie adjusted age?' },
  { id: 'adjusted-age-faq', label: 'Frequently Asked Questions' },
];

export const ADJUSTED_AGE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is adjusted age?',
    answer:
      'Adjusted (corrected) age accounts for prematurity by subtracting how early the baby was born from chronological age. Many clinicians use it for developmental milestones until about 24 months adjusted age.',
  },
  {
    question: 'How are the 18- and 22-month dates calculated?',
    answer:
      'They add 18 and 22 calendar months to the estimated due date (birth date plus days early to full-term 280 days, or the due date you enter).',
  },
  {
    question: 'Are dates stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
