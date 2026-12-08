import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ATB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'atb-how-to', label: 'How to use the age-to-birthday converter' },
  { id: 'atb-related', label: 'Other age and birthday calculators' },
  { id: 'atb-faq', label: 'FAQs' },
];

export const ATB_FAQS: readonly FAQItem[] = [
  {
    question: 'How old would you be if born in 2002?',
    answer:
      'Approximate age ≈ reference year − 2002. Exact age also depends on whether your birthday has already occurred on the reference date—use Birthday → Age with your full date of birth for years, months, and days.',
  },
  {
    question: 'How old am I if I was born in 2003?',
    answer:
      'Subtract 2003 from the reference year, then check whether the birthday month/day has passed. For December 7, 2026 someone born January 15, 2003 is 23 years, 10 months, 22 days.',
  },
  {
    question: 'How old am I if I was born in 1997?',
    answer:
      'Completed age equals calendar years/months/days from the birth date to the reference date. The birthday itself decides whether you have finished another year.',
  },
  {
    question: 'How do I calculate my date of birth from my age?',
    answer:
      'Switch to Age → Birthday, enter years, months, and days, set the reference date, and the calculator subtracts that age with month-end clamping.',
  },
  {
    question: 'What is a reference date in an age calculator?',
    answer:
      'The date on which age is measured (or from which age is subtracted). It defaults to today but can be any valid calendar date.',
  },
  {
    question: 'Can I calculate my exact age in days?',
    answer:
      'Yes. Birthday → Age reports total calendar days lived between the birth date and the reference date (exclusive of the end date).',
  },
  {
    question: 'Can this calculator count hours and minutes?',
    answer:
      'Yes, on Birthday → Age. Enable “Count hours and minutes” and enter both birth and reference times. Without accurate birth time, leave the option off.',
  },
  {
    question: 'How are leap-year birthdays calculated?',
    answer:
      'February 29 births use March 1 as the observed anniversary in non-leap years (same rule as the Age Calculator). Month-end subtraction clamps to the last valid day of the target month.',
  },
];
