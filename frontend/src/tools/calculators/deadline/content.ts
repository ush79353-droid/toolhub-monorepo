import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DEADLINE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Deadline?' },
  { id: 'how-to-use', label: 'How to Use the Deadline Calculator' },
  { id: 'how-calc', label: 'How to Calculate a Deadline' },
  { id: 'before-after', label: 'Before vs After Date Calculations' },
  { id: 'cal-vs-biz', label: 'Calendar Days vs Business Days' },
  { id: 'count-biz', label: 'How to Count Business Days' },
  { id: 'exclude-weekends', label: 'How to Exclude Weekends' },
  { id: 'exclude-holidays', label: 'How to Exclude Public Holidays' },
  { id: 'start-counted', label: 'Should the Start Date Be Counted?' },
  { id: '30-days', label: 'Deadline 30 Days From Today' },
  { id: '90-days', label: 'Deadline 90 Days From Today' },
  { id: 'days-between', label: 'How to Count Days Between Dates' },
  { id: 'filing', label: 'How to Calculate a Filing Deadline' },
  { id: 'weekend-adj', label: 'Weekend Deadline Adjustments' },
  { id: 'holiday-adj', label: 'Holiday Deadline Adjustments' },
  { id: 'legal', label: 'Legal Deadline Counting Conventions' },
  { id: 'months-years', label: 'How Months and Years Are Counted' },
  { id: 'leap', label: 'Leap Years and Deadline Calculations' },
  { id: 'mistakes', label: 'Common Deadline Calculation Mistakes' },
  { id: 'tips', label: 'Deadline Planning Tips' },
  { id: 'dl-faq', label: 'Frequently Asked Questions' },
];

export const DEADLINE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate a deadline?',
    answer:
      'Choose a start date, enter a duration and unit, pick Before or After, then read the calculated deadline. Optionally switch to business days and add holidays.',
  },
  {
    question: 'How do I calculate 30 days from today?',
    answer:
      'Set the start date to today, duration to 30, unit to Days, direction After, and leave “include start date” unchecked. The result is today + 30 calendar days.',
  },
  {
    question: 'How do I count 14 days from a date?',
    answer:
      'Enter that date as the start, set duration to 14 days, and choose After (or Before to go backward).',
  },
  {
    question: 'Does the start date count as day one?',
    answer:
      'By default, no—the start date is excluded. Enable “Include start date as day 1” when your rule counts the start as the first day.',
  },
  {
    question: 'What is the difference between calendar days and business days?',
    answer:
      'Calendar days count every day including weekends. Business days skip your selected non-working weekdays and any custom holidays you add.',
  },
  {
    question: 'Do weekends count toward deadlines?',
    answer:
      'In calendar-day mode, yes. In business-day mode, weekends (or your custom non-working weekdays) do not count.',
  },
  {
    question: 'Do holidays count toward deadlines?',
    answer:
      'Only if you add them as custom holidays (or leave them out). This tool does not invent an official holiday calendar for every country.',
  },
  {
    question: 'What happens when a deadline falls on Saturday?',
    answer:
      'With no adjustment, Saturday remains the result. Choose “Next business day” or “Previous business day” under advanced rules if your process requires moving off weekends.',
  },
  {
    question: 'What happens when a deadline falls on Sunday?',
    answer:
      'Same as Saturday: keep it, or apply a next/previous business-day adjustment when configured.',
  },
  {
    question: 'How do I calculate a deadline before a specific date?',
    answer:
      'Use direction Before, or use Find start date mode with the known deadline and work backward.',
  },
  {
    question: 'How do I calculate business days between dates?',
    answer:
      'Open Days between dates mode, enter start and end dates, and configure weekends/holidays. The result shows both calendar and business-day differences.',
  },
  {
    question: 'How do I calculate a deadline excluding holidays?',
    answer:
      'Use business-day mode, add each holiday date under Advanced, then calculate. Holidays on weekends are not double-counted.',
  },
  {
    question: 'What happens when adding one month to January 31?',
    answer:
      'The calculator clamps to the last valid day of the target month (for example, January 31, 2027 + 1 month → February 28, 2027).',
  },
  {
    question: 'How do leap years affect deadlines?',
    answer:
      'February 29 exists only in leap years. Adding one year to February 29, 2028 yields February 28, 2029 under the clamp-to-last-valid-day rule.',
  },
  {
    question: 'How do I calculate a court filing deadline?',
    answer:
      'Use this tool only for general date arithmetic. Court rules differ by jurisdiction and filing type—always verify the official rule and calendar.',
  },
  {
    question: 'Are legal deadlines calculated in calendar days?',
    answer:
      'Sometimes calendar days, sometimes business days, sometimes with weekend/holiday extensions. There is no single universal rule.',
  },
  {
    question: 'Can I calculate a deadline backwards?',
    answer:
      'Yes—choose Before, or use Find start date mode to reverse-solve from a known deadline.',
  },
  {
    question: 'How do I calculate 90 business days from today?',
    answer:
      'Set start to today, day type to Business days, duration 90, unit Days, direction After, and add any holidays you need to exclude.',
  },
  {
    question: 'What is the difference between a due date and a deadline?',
    answer:
      'In everyday use they often mean the same target date. Some processes distinguish a due date from a later grace deadline—confirm the definition you need.',
  },
  {
    question: 'Can different time zones affect deadlines?',
    answer:
      'This calculator uses date-only arithmetic so DST shifts do not move the calendar day. If a filing specifies an exact local time, verify that separately—this tool does not invent an hour.',
  },
];
