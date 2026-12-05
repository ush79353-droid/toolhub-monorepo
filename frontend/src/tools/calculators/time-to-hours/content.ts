import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-convert',
    label: 'How to convert time to hours?',
  },
  {
    id: 'how-to-use',
    label:
      'How to use this time to hours calculator to perform time to hours conversion?',
  },
  { id: 'related', label: 'Here are some other related calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const TTH_FAQS: readonly FAQItem[] = [
  {
    question:
      'How many hours are there in 2 hours 30 minutes and 30 seconds?',
    answer:
      '2 + 30/60 + 30/3600 = 2 + 0.5 + 0.008333… = 2.508333… hours (displayed as 2.5083 hrs).',
  },
  {
    question: 'How can I convert minutes into hours?',
    answer:
      'Divide the number of minutes by 60. Formula: Hours = Minutes ÷ 60. Example: 45 ÷ 60 = 0.75 hours.',
  },
  {
    question: 'What are the advantages of using decimal hours?',
    answer:
      'Decimal hours simplify arithmetic for payroll, time tracking, project reporting, and scientific calculations because you add and multiply a single number instead of carrying minutes and seconds.',
  },
  {
    question: 'What is the decimal hour format?',
    answer:
      'Decimal hours represent a duration as one hour value with a fractional part. Example: 1 hour and 30 minutes = 1.5 decimal hours.',
  },
  {
    question: 'How do I convert seconds into decimal hours?',
    answer: 'Divide seconds by 3,600. Example: 30 ÷ 3600 ≈ 0.008333 hours.',
  },
  {
    question: 'How many decimal hours are in 45 minutes?',
    answer: '45 ÷ 60 = 0.75 hours.',
  },
  {
    question: 'How many hours are in 90 minutes?',
    answer:
      '90 ÷ 60 = 1.5 hours. This calculator’s Minutes field accepts 0–59 only; enter 1 hour and 30 minutes instead of 90 minutes.',
  },
  {
    question: 'Does the calculator support seconds?',
    answer:
      'Yes. Enter seconds (0–59) in the Seconds field; they convert as S ÷ 3600.',
  },
];
