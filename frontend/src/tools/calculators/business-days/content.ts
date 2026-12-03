import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIZ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'overview', label: 'Business Days Calculator Overview' },
  { id: 'duration', label: 'How to Find the Duration Between Dates' },
  { id: 'how-calc', label: 'How to Calculate Business Days' },
  { id: 'sundays', label: 'Working Days Excluding Only Sundays' },
  { id: 'holidays', label: 'Excluding Other Holidays' },
  { id: 'biz-faq', label: 'Frequently Asked Questions' },
];

export const BIZ_FAQS: readonly FAQItem[] = [
  {
    question: 'What are considered business days?',
    answer:
      'Working days under your chosen rules—commonly Monday–Friday, sometimes Monday–Saturday, or all seven days before holiday exclusions.',
  },
  {
    question: 'How many business days do we have in a year?',
    answer:
      'It depends on the year and weekend rules. A common Mon–Fri year has about 260–262 weekdays before holidays.',
  },
  {
    question: 'How many business days do we have in a month?',
    answer:
      'Count weekdays (or your chosen mode) in that month, then subtract in-range holidays that fall on those days.',
  },
  {
    question: 'Do business days include public holidays?',
    answer:
      'Not automatically. Enter holidays to exclude them; calendars differ by country and employer.',
  },
  {
    question: 'How many business days do we have in 2026?',
    answer:
      'Use this calculator with Jan 1–Dec 31 2026, your weekend mode, and your holiday list—there is no single universal number.',
  },
  {
    question: 'How do I calculate business days between two dates?',
    answer:
      'Enter start and end, choose whether to include the end date, pick a weekend mode, add holidays, and read the total.',
  },
  {
    question: 'How do I exclude weekends when calculating working days?',
    answer: 'Select “Exclude weekends” (Monday–Friday only).',
  },
  {
    question: 'How do I calculate business days excluding Sundays only?',
    answer:
      'Select “Exclude only Sundays” so Saturday still counts as a working day.',
  },
  {
    question: 'How many working days are in a typical week?',
    answer: 'Five for Mon–Fri schedules; six if Saturday is worked; seven if every day counts.',
  },
  {
    question: 'What is the difference between business days and calendar days?',
    answer:
      'Calendar days count every date in the range. Business days apply weekend and holiday filters.',
  },
  {
    question: 'Are Saturdays considered business days?',
    answer:
      'Only in “all days” or “exclude only Sundays” modes—not when weekends are excluded.',
  },
  {
    question: 'Are Sundays considered business days?',
    answer: 'Only in “include all days of the week” mode.',
  },
  {
    question: 'How do holidays affect business-day calculations?',
    answer:
      'A holiday removes a day only if it falls in range and would otherwise be a business day.',
  },
  {
    question: 'How do I exclude public holidays?',
    answer: 'Open Holidays to be excluded and enter each date (up to 50).',
  },
  {
    question: 'Can I enter my own holidays?',
    answer: 'Yes—custom company or personal non-working dates are supported.',
  },
  {
    question: 'Can I exclude multiple holidays?',
    answer: 'Yes—add fields dynamically up to 50 unique dates.',
  },
  {
    question: 'Does the calculator include the start date?',
    answer: 'Yes. The start date is always included when the range is valid.',
  },
  {
    question: 'Does the calculator include the end date?',
    answer:
      'Only when “Include end date” is checked. Otherwise the end date is excluded.',
  },
  {
    question: 'How do I calculate working days in Excel?',
    answer:
      'Excel NETWORKDAYS / NETWORKDAYS.INTL are common; this tool provides a browser equivalent with custom holidays.',
  },
  {
    question: 'How many business days are in February?',
    answer:
      'Depends on the year (28/29 days) and which weekdays fall in the month—run February’s dates here.',
  },
  {
    question: 'How many business days are in a leap year?',
    answer:
      'One extra calendar day (Feb 29) may add a weekday or weekend day depending on the year.',
  },
  {
    question: 'How many weekdays are in a year?',
    answer:
      'Usually 260–262 Monday–Friday days before holiday exclusions; leap years and calendar layout change the count.',
  },
  {
    question: 'How do I calculate five working days from a date?',
    answer:
      'Advance day by day under your mode until five business days are counted (or use a related date-add tool).',
  },
  {
    question: 'How do I calculate ten business days from today?',
    answer:
      'Count ten qualifying days forward from today with your weekend/holiday rules.',
  },
  {
    question: 'What does three business days mean?',
    answer:
      'Three days that qualify under the chosen working schedule, skipping excluded weekends/holidays.',
  },
  {
    question: 'Does a public holiday falling on Sunday count twice?',
    answer:
      'No. If Sunday is already excluded by mode, the holiday does not subtract again.',
  },
  {
    question: 'What happens when a holiday falls on Saturday?',
    answer:
      'Under exclude-weekends it is already out; under exclude-sundays or all-days it can subtract once if in range.',
  },
  {
    question: 'Can business days be different in different countries?',
    answer:
      'Yes—weekend patterns and public holidays vary. Configure mode and holidays to match your locale.',
  },
  {
    question: 'How many business days are in two weeks?',
    answer:
      'Typically 10 for Mon–Fri across 14 calendar days, before holidays.',
  },
  {
    question: 'What is the difference between weekdays and business days?',
    answer:
      'Weekdays usually mean Mon–Fri. Business days may also drop holidays or include Saturday.',
  },
  {
    question: 'Can I calculate business days for a future date range?',
    answer: 'Yes—enter any valid future start and end dates.',
  },
  {
    question: 'How many working days are in a six-day workweek?',
    answer: 'Use “Exclude only Sundays”—six days per full week before holidays.',
  },
  {
    question: 'How do I calculate working days without weekends?',
    answer: 'Choose “Exclude weekends.”',
  },
  {
    question: 'How accurate is an online business days calculator?',
    answer:
      'Date-only counting here is deterministic; accuracy of “business” meaning depends on your mode and holiday list.',
  },
  {
    question: 'Can I use the calculator for payroll and project planning?',
    answer:
      'It helps estimate schedules, but confirm against your organization’s official calendar and policies.',
  },
];
