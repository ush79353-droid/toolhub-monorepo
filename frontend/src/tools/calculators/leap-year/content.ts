import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is a leap year?' },
  { id: 'how-to-calculate', label: 'How to calculate leap years?' },
  { id: 'interesting-list', label: 'Interesting leap years list' },
  { id: 'why-leap', label: 'Why do we have leap years?' },
  { id: 'leap-year-faq', label: 'FAQs' },
];

export const LY_FAQS: readonly FAQItem[] = [
  {
    question: 'When is the next leap year?',
    answer:
      'Find the next year after today (or your selected year) that is divisible by 4 but not by 100, unless divisible by 400. After 2025, the next is 2028.',
  },
  {
    question: 'Is 2024 a leap year?',
    answer:
      'Yes. 2024 is divisible by 4 and is not a century year, so it has 366 days.',
  },
  {
    question: 'Why do we have leap years?',
    answer:
      'Earth’s orbit is about 365.2422 days. Adding February 29 roughly every four years keeps the calendar aligned with the seasons.',
  },
  {
    question: 'How long is a leap year?',
    answer: 'A leap year contains 366 days; a common year contains 365.',
  },
  {
    question: 'How do I figure out if a particular year will be a leap year?',
    answer:
      'If divisible by 400 → leap. Else if divisible by 100 → not leap. Else if divisible by 4 → leap. Otherwise common.',
  },
  {
    question: 'Is 1900 a leap year?',
    answer:
      'No. It is divisible by 100 but not by 400, so it is a common year under Gregorian rules.',
  },
  {
    question: 'Is 2000 a leap year?',
    answer: 'Yes. 2000 is divisible by 400.',
  },
  {
    question: 'How many days are in February during a leap year?',
    answer: '29 days.',
  },
  {
    question: 'Is 2100 a leap year?',
    answer: 'No. It is divisible by 100 but not by 400.',
  },
  {
    question: 'Does every fourth year have a leap day?',
    answer:
      'No. Century years are exceptions unless they are also divisible by 400.',
  },
  {
    question: 'Is 2025 a leap year?',
    answer: 'No. 2025 is not divisible by 4.',
  },
  {
    question: 'Is 2028 a leap year?',
    answer: 'Yes.',
  },
  {
    question: 'Is 1600 a leap year?',
    answer: 'Yes—divisible by 400.',
  },
  {
    question: 'Is 1700 a leap year?',
    answer: 'No—century year not divisible by 400.',
  },
  {
    question: 'Is 2400 a leap year?',
    answer: 'Yes—divisible by 400.',
  },
  {
    question: 'How many leap years between 2000 and 2030 inclusive?',
    answer: 'Eight: 2000, 2004, 2008, 2012, 2016, 2020, 2024, and 2028.',
  },
  {
    question: 'What is the next leap year after 2024?',
    answer: '2028.',
  },
  {
    question: 'Do Julian calendar rules match this tool?',
    answer:
      'No. This calculator uses Gregorian rules (including the 100/400 century exception).',
  },
  {
    question: 'Can I check years before the Gregorian reform?',
    answer:
      'You can enter historical year numbers, but real-world calendars before 1582 (and adoption dates by country) may differ.',
  },
  {
    question: 'Are range endpoints inclusive?',
    answer: 'Yes—both start and end years are included when counting leap years.',
  },
  {
    question: 'What if start year is greater than end year?',
    answer: 'The range is rejected with a validation message until you fix the order.',
  },
  {
    question: 'Why is February the leap month?',
    answer:
      'February was historically the final month of the Roman year when intercalation was added; the modern Gregorian leap day remains February 29.',
  },
  {
    question: 'How many days does a common February have?',
    answer: '28 days.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Try Day of the Year, Calendar Calculator, Date Calculator, or Business Days for related calendar math.',
  },
  {
    question: 'Does Share Result include the range list?',
    answer:
      'Yes—when a valid range is present, the summary includes totals and the listed leap years.',
  },
  {
    question: 'What does Reload Calculator do?',
    answer:
      'Clears year and range fields, resets section openness defaults, and clears results/errors.',
  },
  {
    question: 'Is the leap-year list truncated for huge ranges?',
    answer:
      'Yes—the displayed list is capped for performance, but the total leap-year count remains exact.',
  },
  {
    question: 'Supported year range?',
    answer: 'Whole years from 1 through 9999.',
  },
  {
    question: 'Is 1800 a leap year?',
    answer: 'No—century year not divisible by 400.',
  },
  {
    question: 'Is 2020 a leap year?',
    answer: 'Yes.',
  },
  {
    question: 'How often do leap years occur?',
    answer:
      'Usually every four years, skipped on most century years, restored every 400 years.',
  },
  {
    question: 'Does this affect payroll calendars?',
    answer:
      'Leap days can change day-of-week patterns and February length; this tool only reports Gregorian leap status.',
  },
];
