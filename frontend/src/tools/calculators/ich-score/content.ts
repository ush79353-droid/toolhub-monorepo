import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ICH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'ICH medical abbreviation' },
  { id: 'causes', label: 'Intracerebral hemorrhage causes' },
  { id: 'calculator', label: 'ICH score calculator' },
  { id: 'survival', label: 'Brain hemorrhage survival rate in practice' },
  { id: 'ich-faq', label: 'Frequently Asked Questions' },
];

export const ICH_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the ICH Score components?',
    answer:
      'GCS (0–2), age ≥80 (0–1), volume ≥30 mL (0–1), intraventricular extension (0–1), and infratentorial origin (0–1), totaling 0–6.',
  },
  {
    question: 'Are the mortality percents personal predictions?',
    answer:
      'No. They reprint the original Hemphill cohort table for education only.',
  },
];
