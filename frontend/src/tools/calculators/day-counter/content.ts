import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to', label: 'How to use the days calculator' },
  { id: 'how-many', label: 'How many days between dates?' },
  { id: 'dc-faq', label: 'Frequently Asked Questions' },
];

export const DC_FAQS: readonly FAQItem[] = [
  {
    question: 'Does Saturday count as a business day?',
    answer:
      'Not under the default Monday–Friday schedule with Exclude weekends enabled. Check Saturday under Working Time if your schedule includes it.',
  },
  {
    question: 'How do I count days?',
    answer:
      'Enter From and To dates. Exclusive mode counts [From, To); Include end date counts [From, To].',
  },
  {
    question: 'Do holidays count as business days?',
    answer:
      'Only if you leave Exclude holidays unchecked. When enabled, listed holiday dates that fall on working weekdays are removed once.',
  },
  {
    question: 'How do I count five working days?',
    answer:
      'Use a Monday–Friday From/To span with Include end date, or count five weekdays in Working Time results.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Exclusive calendar days equal the UTC date difference. Inclusive days add one for the end date.',
  },
  {
    question: 'How do I calculate the number of days between dates?',
    answer:
      'Pick From and To, choose inclusive or exclusive counting, then read Total days (or switch Time between to weeks/months/years).',
  },
  {
    question: 'Does the day counter include the start date?',
    answer:
      'In the exclusive range model, the start date is included and the end date is excluded unless Include end date is checked.',
  },
  {
    question: 'What does include end date mean?',
    answer:
      'It extends the counted range to include the To date, adding one calendar day versus exclusive counting.',
  },
  {
    question: 'What is inclusive day counting?',
    answer:
      'Both endpoints count. Same dates yield 1 day; Jan 1–Jan 5 yields 5 days.',
  },
  {
    question: 'What is exclusive day counting?',
    answer:
      'The open end excludes To. Same dates yield 0 days; Jan 1–Jan 5 yields 4 days.',
  },
  {
    question: 'How many days are in a week?',
    answer: 'Seven calendar days.',
  },
  {
    question: 'How many working days are in a week?',
    answer:
      'Typically five (Monday–Friday). Your Working Time checkboxes control the schedule.',
  },
  {
    question: 'How many working days are in a year?',
    answer:
      'It depends on the year, leap days, and which weekdays you treat as working—usually about 260–262 for Mon–Fri with no holidays.',
  },
  {
    question: 'How many weekdays are in a month?',
    answer:
      'Months contain 28–31 calendar days, so weekday counts vary by start weekday and length.',
  },
  {
    question: 'How many weekends are between two dates?',
    answer:
      'Non-working days in Date summary reflect days outside your working weekday set (often Saturdays and Sundays).',
  },
  {
    question: 'How do I exclude weekends from a day count?',
    answer:
      'Enable Exclude weekends in Working Time (default) so Saturday and Sunday never count as working days.',
  },
  {
    question: 'How do I calculate working days?',
    answer:
      'Expand Working Time, set weekdays, holidays, and custom exclusions; read Working days in the results.',
  },
  {
    question: 'Are public holidays excluded from working days?',
    answer:
      'Only holidays you enter manually. This tool does not auto-load a country holiday calendar.',
  },
  {
    question: 'How do I calculate days between two historical dates?',
    answer:
      'Enter any valid Gregorian From/To dates in the past; arithmetic is the same as for modern dates.',
  },
  {
    question: 'How do I calculate days until a future event?',
    answer:
      'Set From to today and To to the event date (or reverse them—the tool uses chronological order).',
  },
  {
    question: 'Can I calculate the number of days since a birthday?',
    answer:
      'Yes—use the birthday as From and today as To, then read Total days or Years.',
  },
  {
    question: 'How do leap years affect day counting?',
    answer:
      'A February 29 inside the counted range adds one calendar day versus a non-leap span of the same month/day pair.',
  },
  {
    question: 'How many days are in a leap year?',
    answer: '366 days under Gregorian rules.',
  },
  {
    question: 'Can I count days across multiple years?',
    answer: 'Yes. Multi-year spans are supported for calendar and working-day totals.',
  },
  {
    question: 'How do I calculate weeks between dates?',
    answer:
      'Select Weeks under Time between to see completed weeks plus remaining days.',
  },
  {
    question: 'How do I calculate months between dates?',
    answer:
      'Select Months to show completed calendar months (years×12 + leftover months), not days÷30.',
  },
  {
    question: 'What happens when both dates are identical?',
    answer:
      'Exclusive total days = 0; inclusive = 1. Working days follow the same range rules.',
  },
  {
    question: 'Can I calculate days in the future?',
    answer: 'Yes. Future From and To dates are allowed.',
  },
  {
    question: 'Can I calculate days in the past?',
    answer: 'Yes. Historical dates are supported.',
  },
  {
    question:
      'What is the difference between calendar days and working days?',
    answer:
      'Calendar days count every date in the range. Working days keep only selected weekdays after holiday/custom exclusions.',
  },
  {
    question: 'Can I exclude custom holidays?',
    answer:
      'Yes—add dates under Working Time holidays and/or Custom time excluded dates.',
  },
  {
    question: 'Can I choose a custom working schedule?',
    answer:
      'Yes. Toggle any combination of Monday–Sunday in Working Time.',
  },
  {
    question: 'How are weekends counted?',
    answer:
      'With Exclude weekends on, Saturdays and Sundays are non-working. Turning it off lets you treat them as working if checked.',
  },
  {
    question: 'Can I share my day counter results?',
    answer:
      'Use Share result for a text summary with dates, totals, and working-day counts.',
  },
  {
    question: 'How accurate is an online day counter?',
    answer:
      'For Gregorian date-only arithmetic with documented inclusive rules and manual exclusions, results are exact for those rules—not for timed events or employer calendars.',
  },
];
