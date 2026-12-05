import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'overview', label: 'Calendar Calculator Overview' },
  { id: 'how-to', label: 'How to Use the Calendar Calculator' },
  { id: 'add-days', label: 'Add Days to a Date' },
  { id: 'subtract', label: 'Subtract Days From a Date' },
  { id: 'how-works', label: 'How the Calendar Date Calculator Works' },
  { id: 'gregorian', label: 'History of the Gregorian Calendar' },
  { id: 'timekeeping', label: 'History of Timekeeping Devices' },
  { id: 'cal-faq', label: 'Frequently Asked Questions' },
];

export const CAL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate days until holidays on the calendar?',
    answer:
      'Pick today as the start, add the days until the holiday, or compare dates with a date-difference tool. Holiday dates change yearly.',
  },
  {
    question: 'What calendar do we use?',
    answer:
      'This tool uses the proleptic Gregorian calendar for civil date arithmetic.',
  },
  {
    question: 'What holidays are coming up?',
    answer:
      'Holiday schedules vary by country and organization—check a local calendar; this tool computes date offsets only.',
  },
  {
    question: 'What calendar has 13 months?',
    answer:
      'Some proposed or traditional calendars use 13 months; the Gregorian calendar used here has 12.',
  },
  {
    question: 'How do I add days to a date?',
    answer: 'Choose Add, enter Days (and other units if needed), and read the end date.',
  },
  {
    question: 'How do I subtract days from a date?',
    answer: 'Choose Subtract and enter the number of days to move backward.',
  },
  {
    question: 'How many days are in a calendar year?',
    answer: '365 in a common year; 366 in a leap year.',
  },
  {
    question: 'How many days are in a leap year?',
    answer: '366 days, with February 29 included.',
  },
  {
    question: 'How many weeks are in a year?',
    answer: 'About 52 weeks and one day (two in leap years), not exactly 52.',
  },
  {
    question: 'How many months are in a year?',
    answer: '12 months in the Gregorian calendar.',
  },
  {
    question: 'How many days are in each month?',
    answer:
      '28 or 29 in February; 30 in Apr/Jun/Sep/Nov; 31 in the other months.',
  },
  {
    question: 'How do I add one month to a date?',
    answer:
      'Set Months to 1 (Add). Jan 31 becomes the last day of February.',
  },
  {
    question: 'What happens when I add one month to January 31?',
    answer: 'The result clamps to February 28, or February 29 in a leap year.',
  },
  {
    question: 'How do I calculate 90 days from today?',
    answer: 'Use today’s start date, Add, Days = 90.',
  },
  {
    question: 'How do I calculate 180 days from a date?',
    answer: 'Enter that start date, Add, Days = 180.',
  },
  {
    question: 'How do I calculate 365 days from a date?',
    answer:
      'Add 365 days. That is not always the same as adding one calendar year.',
  },
  {
    question: 'Is one year always 365 days?',
    answer: 'No—leap years have 366 days; calendar years also differ from day counts across Feb 29.',
  },
  {
    question: 'What is a leap year?',
    answer:
      'A year with February 29, following the Gregorian rule (divisible by 4, except centuries not divisible by 400).',
  },
  {
    question: 'How often does a leap year occur?',
    answer: 'Usually every 4 years, with century exceptions as above.',
  },
  {
    question: 'Why does February have 28 or 29 days?',
    answer: 'February is short; leap years insert the 29th to track the solar year.',
  },
  {
    question: 'How do I calculate the date after two weeks?',
    answer: 'Add Weeks = 2 (exactly 14 calendar days).',
  },
  {
    question: 'How do I calculate a date three months from now?',
    answer: 'Add Months = 3 from today’s start date.',
  },
  {
    question: 'How do I calculate a date six months ago?',
    answer: 'Choose Subtract and set Months = 6.',
  },
  {
    question: 'What is the difference between calendar days and working days?',
    answer:
      'Calendar days count every date; working/business days skip weekends/holidays (see Business Days Calculator).',
  },
  {
    question: 'How do I calculate days between two dates?',
    answer:
      'This tool reports the signed day difference after an offset; for two arbitrary dates, use a date-difference or age-style day count.',
  },
  {
    question: 'How do I calculate weeks between dates?',
    answer: 'Divide absolute day difference by 7 (shown as absolute weeks here).',
  },
  {
    question: 'Can I add years, months, weeks, and days together?',
    answer: 'Yes—units apply in order: years, then months, then weeks, then days.',
  },
  {
    question: 'How does the calculator handle leap years?',
    answer:
      'February 29 exists only in leap years; clamping applies when the target month lacks that day.',
  },
  {
    question: 'How does the calculator handle month-end dates?',
    answer: 'Overflowing days clamp to the last valid day of the destination month.',
  },
  {
    question: 'What is the Gregorian calendar?',
    answer:
      'The civil calendar reformed in 1582 to correct Julian drift, with modern leap-year rules.',
  },
  {
    question: 'What is the difference between the Julian and Gregorian calendars?',
    answer:
      'Gregorian skips more leap days on century years, staying closer to the solar year than Julian.',
  },
  {
    question: 'Can I calculate dates in the past?',
    answer: 'Yes—use Subtract or add zero with a past start date.',
  },
  {
    question: 'Can I calculate dates in the future?',
    answer: 'Yes—use Add with positive offsets.',
  },
  {
    question: 'Does adding 30 days equal adding one month?',
    answer: 'No—months vary in length; use Months for calendar months and Days for exact day counts.',
  },
  {
    question: 'How accurate is an online calendar calculator?',
    answer:
      'Gregorian date-only arithmetic here is deterministic within years 1–9999; it does not model historical calendar reforms country by country.',
  },
];
