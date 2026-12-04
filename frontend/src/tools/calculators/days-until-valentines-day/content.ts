import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_UNTIL_VALENTINES_DAY_TOC_ITEMS: readonly TableOfContentsItem[] =
  [
    { id: 'what-is-valentines-day', label: "What is Valentine's Day?" },
    {
      id: 'how-to-calculate',
      label: "How to calculate the days until Valentine's Day",
    },
    {
      id: 'example',
      label: "An example of calculating Valentine's Day countdown",
    },
    {
      id: 'related',
      label:
        "More than Valentine's Day: countdowns for other seasonal celebrations",
    },
    { id: 'faqs', label: 'FAQs' },
  ];

export const DAYS_UNTIL_VALENTINES_DAY_FAQS: readonly FAQItem[] = [
  {
    question: "How do I calculate the days until Valentine's Day?",
    answer:
      'Select a starting date. The calculator finds the next February 14 and returns the exclusive calendar-day count between those dates.',
  },
  {
    question: "How many days are between Christmas and Valentine's Day?",
    answer:
      'From December 25 to the following February 14 is always 51 exclusive calendar days. February 29 in a leap year falls after February 14, so it does not change that Christmas-to-Valentine span.',
  },
  {
    question: "Is Valentine's Day always on February 14?",
    answer:
      "Yes. Valentine's Day is observed annually on February 14.",
  },
  {
    question: "What happens if I select a date after Valentine's Day?",
    answer:
      'The calculator automatically uses February 14 of the following year.',
  },
  {
    question: "Does Valentine's Day change dates in leap years?",
    answer:
      "No. Valentine's Day remains February 14. Leap years can change the countdown only when February 29 falls strictly between your From date and the target February 14.",
  },
  {
    question: 'Can I calculate the countdown from a past date?',
    answer:
      'Yes. Choose any valid From date; the result is the exclusive calendar days until the next February 14 relative to that date.',
  },
];
