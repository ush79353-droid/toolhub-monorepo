import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HTD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'converting-hours-into-decimals',
    label: 'Converting hours into decimals',
  },
  {
    id: 'how-to-use',
    label: 'How to use hours to decimal calculator',
  },
  { id: 'similar-tools', label: 'Other similar tools' },
  { id: 'hours-to-decimal-faq', label: 'FAQs' },
];

export const HTD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is 1 hour and 30 minutes converted into decimal hours?',
    answer:
      '1 hour and 30 minutes = 1.5 decimal hours. Add whole hours to minutes÷60: 1 + 30/60 = 1.5.',
  },
  {
    question: 'How do I convert time into decimal hours?',
    answer:
      'Note the hours, divide minutes by 60, divide seconds by 3600, then sum: H + M/60 + S/3600.',
  },
  {
    question: 'How do I convert 45 minutes into decimal hours?',
    answer: '45 ÷ 60 = 0.75 decimal hours.',
  },
  {
    question: 'How do I convert 2 hours and 15 minutes into decimal hours?',
    answer: '2 + 15/60 = 2.25 decimal hours.',
  },
  {
    question: 'How do I convert decimal hours into hours and minutes?',
    answer:
      'Take the whole-number hours. Multiply the fractional part by 60 for minutes (then residual × 60 for seconds). Example: 2.5 → 2 hours + 0.5×60 = 30 minutes.',
  },
  {
    question: 'How many decimal hours are in 30 minutes?',
    answer: '30 ÷ 60 = 0.5 decimal hours.',
  },
  {
    question: 'How many decimal minutes are in one hour?',
    answer: '60 decimal minutes.',
  },
  {
    question: 'Why do businesses use decimal hours?',
    answer:
      'Payroll, billing, timesheets, and scheduling often track time in decimal hours so rates multiply cleanly (for example 1.5 × hourly wage).',
  },
];
