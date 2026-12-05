import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EVF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'evf-expert-cost',
    label: 'How much does hiring an experienced person cost?',
  },
  {
    id: 'evf-fresher-cost',
    label: 'How much would hiring a fresher cost?',
  },
  { id: 'evf-how-to', label: 'How to use this calculator' },
];

export const EVF_FAQS: readonly FAQItem[] = [
  {
    question: 'What does this calculator compare?',
    answer:
      'Direct cash costs: monthly wages × tenure months, plus one-time hiring costs, plus (for freshers) a one-time training cost. It does not score productivity or soft skills.',
  },
  {
    question: 'Is training cost monthly or total?',
    answer:
      'Total. The training period field is informational and does not multiply the training cost. Do not enter a monthly training fee unless you first multiply it yourself.',
  },
  {
    question: 'Why does the chart rise each month?',
    answer:
      'Each series adds one month of wages to the cumulative total. Hiring (and fresher training) are included once from month 1 onward.',
  },
];
