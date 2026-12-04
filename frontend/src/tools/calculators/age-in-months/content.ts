import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_MONTHS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'why-months', label: 'Why do we use months?' },
  { id: 'history-of-the-month', label: 'History of the month' },
  { id: 'julian-months', label: 'The months in the Julian calendar' },
  { id: 'how-to-calculate', label: 'How to calculate your age in months' },
  { id: 'how-to-use', label: 'How to use age in months calculator' },
  {
    id: 'other-calculators',
    label: 'Other chronological age calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_MONTHS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my age in months?',
    answer:
      'Use completed calendar months between two dates (years×12 + remaining months after the Age Calculator day-borrow rules). Do not divide total days by 30.',
  },
  {
    question: 'What is the age in months of a 26-year-old baby?',
    answer:
      'A 26-month-old is a toddler (~2 years + 2 months). A 26-year-old adult is about 312 completed months on matching anniversary dates—not a baby.',
  },
  {
    question: 'How many months does a US presidential term last?',
    answer:
      'A standard four-year presidential term spans 48 calendar months on matching anniversary dates.',
  },
  {
    question: 'Why are there 12 months in a year?',
    answer:
      'Modern civil calendars inherited a twelve-month year from Roman calendar reforms that shaped the Julian system and later the Gregorian calendar.',
  },
  {
    question: 'How many months are in 1 year?',
    answer: '12 calendar months.',
  },
  {
    question: 'How many months are in 5 years?',
    answer: '60 calendar months on matching anniversary dates.',
  },
  {
    question: 'How many months are in 10 years?',
    answer: '120 calendar months on matching anniversary dates.',
  },
  {
    question: 'How many months are in 100 years?',
    answer: '1,200 calendar months on matching anniversary dates.',
  },
  {
    question: 'How many days are in a month?',
    answer:
      'It depends on the month: 28–31 days (February 28, or 29 in a leap year).',
  },
  {
    question: 'Is every month 30 days?',
    answer:
      'No. Calendar months have different lengths, which is why this tool does not use days÷30.',
  },
  {
    question: 'Does February count as a full month?',
    answer:
      'Yes—February is a full calendar month even though it is shorter. Leap years add February 29.',
  },
  {
    question: 'How are leap-year birthdays calculated?',
    answer:
      'Completed months follow the shared Age Calculator borrow rules. A February 29 birth to the next February 28 is typically 11 completed months plus remaining days—not a full year until the next valid anniversary progression.',
  },
  {
    question: 'Can I calculate age in months using a past date?',
    answer:
      'Yes—set Current date to any valid date on or after the date of birth.',
  },
  {
    question: 'Can I calculate age in months using a future date?',
    answer:
      'Yes—the reference date may be in the future; birth dates cannot be after today.',
  },
];
