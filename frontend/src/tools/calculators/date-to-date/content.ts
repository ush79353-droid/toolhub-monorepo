import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DTD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to', label: 'How to use the date-to-date calculator' },
  { id: 'day-count', label: 'Day count calculator' },
  { id: 'year-to-date', label: 'Year to date calculator' },
  { id: 'curiosities', label: 'Between dates: curiosities about time' },
  { id: 'dtd-faq', label: 'Frequently Asked Questions' },
];

export const DTD_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the time between two dates?',
    answer:
      'Enter a start date and an end date. The calculator returns completed years, months, and remaining days using Gregorian calendar arithmetic.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Exclusive total days count the UTC calendar difference without adding the end date. Enable Include end date to count both endpoints.',
  },
  {
    question: 'Does the calculator include the end date?',
    answer:
      'Only when Include end date is checked. That option adds one day to day-based totals (days, weeks remainder, hours, minutes)—not to the years/months/days breakdown.',
  },
  {
    question:
      'What is the difference between inclusive and exclusive date counting?',
    answer:
      'Exclusive counting measures elapsed calendar days from start to end (same dates = 0). Inclusive counting treats both selected days as counted days (same dates = 1).',
  },
  {
    question: 'How do I calculate years between two dates?',
    answer:
      'Completed years are full anniversary periods between the earlier and later dates, not totalDays ÷ 365.',
  },
  {
    question: 'How do I calculate months between two dates?',
    answer:
      'After removing completed years, remaining complete calendar months are counted, then leftover days.',
  },
  {
    question: 'How do I calculate weeks between two dates?',
    answer:
      'Total weeks = floor(total days ÷ 7), with remaining days shown separately in More data.',
  },
  {
    question: 'How do I calculate the number of days between two dates manually?',
    answer:
      'Normalize both dates to midnight UTC (or any fixed zone), subtract day serials, then optionally add 1 for inclusive counting.',
  },
  {
    question: 'How many days are in a leap year?',
    answer: '366 days when February 29 exists under Gregorian rules.',
  },
  {
    question: 'How many days are in a normal year?',
    answer: '365 days in a common (non-leap) year.',
  },
  {
    question: 'What happens when a date range includes February 29?',
    answer:
      'That leap day increases exclusive elapsed days by one versus a non-leap span of the same month/day pair. More data reports how many Feb 29 dates fall in the interval.',
  },
  {
    question: 'How many hours are between two dates?',
    answer:
      'This tool uses whole calendar days × 24. It does not model clock times or daylight-saving shifts.',
  },
  {
    question: 'How many minutes are between two dates?',
    answer:
      'Minutes = total calendar days × 1,440 under the same day-count convention as hours.',
  },
  {
    question: 'Can I calculate dates in the past?',
    answer: 'Yes. Any valid Gregorian calendar dates in the supported range work.',
  },
  {
    question: 'Can I calculate dates in the future?',
    answer: 'Yes. Future start and end dates are allowed.',
  },
  {
    question: 'How do I calculate my employment duration?',
    answer:
      'Use hire date as start and today (or end of employment) as end. Prefer exclusive days unless company policy counts both endpoints.',
  },
  {
    question: 'How do I calculate the time between two anniversaries?',
    answer:
      'Enter the two anniversary dates; completed years/months/days follow the shared calendar-age engine.',
  },
  {
    question: 'How do I calculate the duration between two birthdays?',
    answer:
      'Enter each birthday date. For age since birth, the Age or Chronological Age calculators may fit better.',
  },
  {
    question: 'What is a calendar year?',
    answer:
      'A Gregorian year from January 1 through December 31 (365 or 366 days).',
  },
  {
    question: 'What is a completed year?',
    answer:
      'A full year period that has finished between the two dates—for example, Jan 1 2026 to Jan 1 2027 is one completed year.',
  },
  {
    question: 'Why do months have different numbers of days?',
    answer:
      'Gregorian months alternate historically fixed lengths; February has 28 or 29 days.',
  },
  {
    question: 'How do leap years affect date differences?',
    answer:
      'They insert February 29, changing total day counts and sometimes month-end borrows around late February.',
  },
  {
    question: 'What is the Gregorian calendar?',
    answer:
      'The civil calendar used in most countries today, with leap years divisible by 4 except century years not divisible by 400.',
  },
  {
    question: 'What is the Julian calendar?',
    answer:
      'An earlier solar calendar with a simpler leap rule (every 4 years). It drifts relative to the seasons compared with Gregorian.',
  },
  {
    question: 'Why did some countries change their calendars?',
    answer:
      'To realign civil dates with the seasons after accumulated leap-day drift under Julian rules.',
  },
  {
    question: 'How many weeks are there between two dates?',
    answer:
      'See Total weeks in More data based on the selected day-count mode.',
  },
  {
    question: 'Can I calculate the difference between dates across different years?',
    answer: 'Yes. Multi-year spans are supported, including multiple leap days.',
  },
  {
    question: 'What happens when both selected dates are the same?',
    answer:
      'Calendar duration is 0 years, 0 months, 0 days. Exclusive days = 0; inclusive days = 1.',
  },
  {
    question: 'How accurate is an online date difference calculator?',
    answer:
      'For Gregorian date-only arithmetic with documented inclusive rules, results are exact for calendar days—not for timed events or other calendars.',
  },
  {
    question: 'Can I calculate dates spanning multiple leap years?',
    answer:
      'Yes. Leap-day counting tallies each February 29 inside the selected interval.',
  },
  {
    question: 'How do I calculate the number of days from today to a future date?',
    answer:
      'Set start to today and end to the future date (or reverse them—the tool reports chronological duration).',
  },
  {
    question:
      'What is the difference between elapsed days and calendar duration?',
    answer:
      'Elapsed days are a single day total. Calendar duration breaks the same span into years, months, and leftover days.',
  },
  {
    question: 'How do I calculate the number of months between dates accurately?',
    answer:
      'Use completed calendar months after years are removed—not totalDays ÷ 30.',
  },
  {
    question:
      'What is the difference between calendar days and business days?',
    answer:
      'Calendar days include weekends and holidays. Business-day tools skip non-working days by policy.',
  },
  {
    question: 'Can I share my date calculation results?',
    answer:
      'Yes. Use Share result to copy a text summary with dates, duration, and totals.',
  },
];
