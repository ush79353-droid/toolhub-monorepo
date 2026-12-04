import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_UNTIL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the days until calculator',
  },
  {
    id: 'count-days',
    label: "Let's count the days until a final date",
  },
  {
    id: 'related',
    label: 'Additional time and event countdown calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_UNTIL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the days until my final exams?',
    answer:
      'Set From to today and To to the exam date. Example: September 3, 2023 → May 20, 2024 = 260 exclusive calendar days.',
  },
  {
    question: 'Can I determine the days until my retirement?',
    answer:
      'Yes—enter today’s date as From and your planned retirement date as To. Update To whenever plans change.',
  },
  {
    question: 'How many days until the 9th of September?',
    answer:
      'It depends on your From date and year. Example: August 15, 2023 → September 9, 2023 = 25 days.',
  },
  {
    question: 'How many days are left until my birthday?',
    answer:
      'Set From to today and To to this year’s (or next year’s) birthday date.',
  },
  {
    question: 'How do I calculate days until a specific event?',
    answer:
      'Enter the start date in From and the event date in To. The result is the exclusive calendar-day difference.',
  },
  {
    question: 'Does the calculator count the starting day?',
    answer:
      'No—the default is exclusive: End − Start. Same dates → 0 days.',
  },
  {
    question: 'Can I calculate days between past dates?',
    answer:
      'Yes. If To is before From, the result is labelled as days since and the signed difference is negative.',
  },
  {
    question: 'Can I calculate days until next year?',
    answer:
      'Yes—set To to a date in the next calendar year.',
  },
  {
    question: 'How do leap years affect countdown calculations?',
    answer:
      'February 29 is included when it falls strictly between From and To.',
  },
  {
    question: 'Can I calculate days until Christmas?',
    answer:
      'Set To to December 25 of the target year and From to your start date.',
  },
  {
    question: "Can I calculate days until New Year's Eve?",
    answer:
      'Set To to December 31 of the target year.',
  },
  {
    question: 'Is the Days Until Calculator free?',
    answer:
      'Yes—it runs in the browser on Omega Calculators without an account.',
  },
  {
    question: 'Can I use the calculator on my mobile phone?',
    answer:
      'Yes—the shared tool page is responsive for phones and tablets.',
  },
];
