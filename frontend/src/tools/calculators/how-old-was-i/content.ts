import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOWI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-old-was-i-on-that-date',
    label: 'How old was I on that date? How to calculate your age in the past',
  },
  {
    id: 'how-old-when',
    label: 'How to calculate how old you were when…',
  },
  {
    id: 'how-to-use',
    label: 'How to calculate how old you are with Omega Calculator',
  },
  { id: 'how-old-was-i-faq', label: 'FAQs' },
];

export const HOWI_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate how old I was on my past birthdays?',
    answer:
      'Enter your birth date and the past birthday as Calculate age on. The result shows completed years (and months/days if that format is selected). Each completed birthday adds one year.',
  },
  {
    question: 'How old was my mother when I was born?',
    answer:
      "Use your mother's date of birth as Date of birth and your birth date as Calculate age on. The calculator returns her exact age on the day you were born.",
  },
  {
    question: 'How do I calculate how old I was on a specific date?',
    answer:
      'Enter your birth date and the historical date, then read the age in years/months/days or switch to total months, weeks, or days.',
  },
  {
    question: 'How old was I in the year 2000?',
    answer:
      'It depends on your birthday and the exact date in 2000. If your birthday had already occurred by that date, you were one year older than if it had not. Enter both dates for the exact answer.',
  },
  {
    question: 'Can I calculate my age on any past date?',
    answer:
      'Yes—any calculation date on or after your birth date is supported, including future dates.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Calendar exact-age borrow and exclusive UTC day counts include leap days. Feb 29 birthdays observe March 1 in non-leap years.',
  },
  {
    question: 'Can I calculate my age in months?',
    answer:
      'Yes. Choose Total Months from Show result as. That is completed calendar months (years×12 + months), not days÷30.',
  },
  {
    question: 'Can I calculate how old I was on a specific birthday?',
    answer:
      'Set Calculate age on to that birthday. On an exact anniversary the Y/M/D result shows N years / 0 months / 0 days.',
  },
  {
    question:
      'Why can two people born in the same year have different ages on a particular date?',
    answer:
      'Because age depends on whether each person’s birthday has already occurred by that date—not only on the birth year.',
  },
];
