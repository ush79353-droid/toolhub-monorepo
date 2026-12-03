import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-means', label: 'What does the term day of the year mean?' },
  { id: 'days-in-year', label: 'How many days are there in a year?' },
  { id: 'days-left', label: 'How to calculate days left in the year' },
  { id: 'how-to', label: 'How to use our day of the year calculator' },
  { id: 'doy-faq', label: 'Frequently Asked Questions' },
];

export const DOY_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate what day of the year it is out of 365?',
    answer:
      'Count calendar days from January 1 (day 1) through your date. In a leap year the year has 366 days instead of 365.',
  },
  {
    question: 'What day of the year was March 16, 1977?',
    answer:
      'March 16, 1977 was day 75 of a non-leap year (31 + 28 + 16).',
  },
  {
    question: 'When is my birthday if I was born on February 29?',
    answer:
      'In non-leap years many civil systems observe Feb 28 or Mar 1. This tool only reports ordinal days for valid calendar dates—Feb 29 exists only in leap years.',
  },
  {
    question: 'How many days are in a regular year?',
    answer: '365 days.',
  },
  {
    question: 'How many days are in a leap year?',
    answer: '366 days.',
  },
  {
    question: 'What is the 100th day of the year?',
    answer:
      'In a non-leap year, April 10. In a leap year, April 9.',
  },
  {
    question: 'What is the 200th day of the year?',
    answer:
      'In a non-leap year, July 19. In a leap year, July 18.',
  },
  {
    question: 'What is the 300th day of the year?',
    answer:
      'In a non-leap year, October 27. In a leap year, October 26.',
  },
  {
    question: "What is today's day number?",
    answer:
      'Open the calculator—the present-date panel shows today’s ordinal day for your local calendar date.',
  },
  {
    question: 'What is the first day of the year?',
    answer: 'January 1 — always day 1.',
  },
  {
    question: 'What is the last day of the year?',
    answer:
      'December 31 — day 365 in a common year, day 366 in a leap year.',
  },
  {
    question: 'How do I calculate the day number of a date?',
    answer:
      'Add the lengths of complete months before the date, then add the day of the month, accounting for February 29 in leap years.',
  },
  {
    question: 'What is an ordinal date?',
    answer:
      'A year plus the day number within that year (YYYY-DDD style), such as 2026-358 for December 24, 2026.',
  },
  {
    question: 'How do leap years affect day numbering?',
    answer:
      'Dates on or after March 1 shift by one day number later than in a common year because of February 29.',
  },
  {
    question: 'Why does February have 29 days?',
    answer:
      'Leap days keep the civil calendar aligned with Earth’s orbital year under Gregorian rules.',
  },
  {
    question: 'How do I know whether a year is a leap year?',
    answer:
      'Divisible by 400, or divisible by 4 but not by 100.',
  },
  {
    question: 'How many days are left in the current year?',
    answer:
      'Total days in the year minus today’s day number—shown in the present-date panel.',
  },
  {
    question: 'How many days have passed this year?',
    answer:
      'The day number itself is the count of days elapsed including today.',
  },
  {
    question: 'What is day 365 of the year?',
    answer:
      'December 31 in a common year; December 30 in a leap year.',
  },
  {
    question: 'What is day 366 of the year?',
    answer: 'December 31 in a leap year only.',
  },
  {
    question: 'Is every fourth year a leap year?',
    answer:
      'Mostly, but century years must also be divisible by 400 (1900 was not; 2000 was).',
  },
  {
    question: 'Was 1900 a leap year?',
    answer: 'No—1900 is divisible by 100 but not by 400.',
  },
  {
    question: 'Was 2000 a leap year?',
    answer: 'Yes—2000 is divisible by 400.',
  },
  {
    question: 'How many days are left after June 30?',
    answer:
      'In a common year June 30 is day 181, so 184 days remain. In a leap year it is day 182, so 184 remain as well (366 − 182).',
  },
  {
    question: 'What day number is December 31?',
    answer: '365 or 366 depending on leap year.',
  },
  {
    question: 'How do I calculate the day of the year manually?',
    answer:
      'Sum days in prior months for that year, add the day of month, then subtract from 365/366 for remaining days.',
  },
  {
    question:
      'What is the difference between day of the year and day of the month?',
    answer:
      'Day of the month is 1–28/29/30/31 within a month. Day of the year is 1–365/366 within the whole year.',
  },
  {
    question: 'Can I calculate the day number for a past year?',
    answer: 'Yes—enter any valid historical Gregorian date.',
  },
  {
    question: 'Can I calculate the day number for a future year?',
    answer: 'Yes—future dates are supported.',
  },
  {
    question:
      'What happens to day numbers after February in a leap year?',
    answer:
      'From March 1 onward they are one higher than the same month/day in a common year.',
  },
  {
    question: 'How many days are in February?',
    answer: '28 in a common year; 29 in a leap year.',
  },
  {
    question: 'What is the Julian day number?',
    answer:
      'An astronomical continuous day count since a fixed epoch—not the same as the calendar ordinal day of the year.',
  },
  {
    question:
      'What is the difference between ordinal date and Julian date?',
    answer:
      'Ordinal date means year + day-of-year. Julian Day Number is a different scientific day serial used in astronomy.',
  },
  {
    question: 'How accurate is an online day-of-year calculator?',
    answer:
      'For Gregorian date-only arithmetic with documented leap rules, ordinal days and remaining days are exact.',
  },
  {
    question: 'Can I share my day-of-year calculation?',
    answer:
      'Yes—use Share result for a text summary with day number, remaining days, and leap-year status.',
  },
];
