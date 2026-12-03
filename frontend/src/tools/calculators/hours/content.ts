import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOURS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'add-hours', label: 'Add hours calculator' },
  { id: 'converter', label: 'Hour converter' },
  { id: 'between', label: 'Calculate hours between two times' },
  { id: 'timecard', label: 'Time card hour calculator' },
  { id: 'from-now', label: 'Hours from now calculator' },
  { id: 'hours-faq', label: 'Frequently Asked Questions' },
];

export const HOURS_FAQS: readonly FAQItem[] = [
  {
    question: 'How to calculate hours worked?',
    answer:
      'Subtract start from end in minutes, then subtract unpaid break minutes. Overnight shifts treat end before start as next day.',
  },
  {
    question: 'How many hours is part-time (a day)?',
    answer:
      'It varies by employer and agreement—often fewer than a full-time day, but there is no universal legal number.',
  },
  {
    question: 'How to calculate hours worked per week?',
    answer:
      'Add each enabled day’s net working minutes, then convert to hours and minutes or decimal hours.',
  },
  {
    question: 'How to calculate overtime hours?',
    answer:
      'Compare actual worked time to your applicable threshold. Overtime rules differ by jurisdiction and contract—this tool does not apply legal OT rules.',
  },
  {
    question: 'How do I calculate hours between two times?',
    answer:
      'Convert both clocks to minutes from midnight and subtract. If end is earlier and overnight is allowed, add 24 hours.',
  },
  {
    question: 'How do I calculate decimal hours?',
    answer:
      'Divide minutes by 60 and add to whole hours (e.g., 8 hours 15 minutes = 8.25).',
  },
  {
    question: 'How many minutes are in one hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How many seconds are in one hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'How do I calculate hours across midnight?',
    answer:
      'Enable overnight mode so an end time earlier than the start is treated as the next calendar day.',
  },
  {
    question: 'Can I add decimal hours?',
    answer:
      'Yes—enter decimal hours (and optional extra minutes). They convert to total minutes before adding to the start time.',
  },
  {
    question: 'What happens when I add more than 24 hours?',
    answer:
      'The clock wraps modulo 24 hours and we report how many days ahead the result falls.',
  },
  {
    question: 'How do I convert hours to days?',
    answer: 'Divide decimal hours by 24.',
  },
  {
    question: 'How do I convert 2.75 hours to hours and minutes?',
    answer: '2.75 × 60 = 165 minutes → 2 hours 45 minutes.',
  },
  {
    question: 'How do I convert 2 hours 30 minutes to decimal?',
    answer: '2 + 30/60 = 2.5 decimal hours.',
  },
  {
    question: 'Can weekends be excluded from weekly hours?',
    answer: 'Yes—uncheck Saturday and Sunday (or any day) in weekly mode.',
  },
  {
    question: 'How are breaks handled?',
    answer:
      'Enter break minutes per day; they are subtracted from that day’s gross span.',
  },
  {
    question: 'What if break is longer than the shift?',
    answer: 'The day is invalid—net hours cannot be negative.',
  },
  {
    question: 'Does the timer keep running in a background tab?',
    answer:
      'Elapsed time uses wall-clock math; ticks pause updates while hidden and catch up when visible.',
  },
  {
    question: 'How do I pause and resume the timer?',
    answer: 'Pause stores accumulated seconds; Start/Resume continues from there.',
  },
  {
    question: 'Is this a payroll system?',
    answer: 'No—it is an educational hours calculator only.',
  },
  {
    question: 'What time format do inputs use?',
    answer: 'Native time inputs in 24-hour HH:MM; results also show 12-hour labels.',
  },
  {
    question: 'What if start and end times are equal?',
    answer: 'Duration is 0 minutes (not a full 24-hour shift).',
  },
  {
    question: 'Can I share results?',
    answer: 'Yes—Share result copies the mode, inputs summary, and calculated values.',
  },
  {
    question: 'What does Reload do?',
    answer: 'Restores the default between-times mode and sample values; resets the timer.',
  },
  {
    question: 'What does Clear do?',
    answer: 'Clears fields for the current mode and results while keeping the selected mode.',
  },
  {
    question: 'How accurate are conversions?',
    answer:
      'Internal math uses minutes (and seconds for the timer). Display rounding is applied only for labels.',
  },
  {
    question: 'Is overnight always assumed?',
    answer:
      'In between mode, overnight is on by default but can be turned off to require end ≥ start.',
  },
  {
    question: 'How do weekly overnight shifts work?',
    answer:
      'If end is before start on an enabled day, the span is treated as overnight automatically.',
  },
  {
    question: 'Where can I track full timesheets?',
    answer:
      'See the Time Card Calculator for multi-shift days and payroll-oriented features.',
  },
  {
    question: 'Where can I plan 8-hour shifts?',
    answer: 'Use the 8-Hour Shift Calculator for end-time planning with break rules.',
  },
  {
    question: 'Can I convert seconds to hours?',
    answer: 'Yes—choose Seconds as the source unit and Hours as the destination.',
  },
  {
    question: 'Does adding hours change the calendar date?',
    answer:
      'We report how many midnights are crossed; we do not attach a timezone calendar date.',
  },
  {
    question: 'Why use integer minutes?',
    answer:
      'To avoid floating-point drift in duration math. Decimal hours are derived for display.',
  },
  {
    question: 'How many hours are in a standard Mon–Fri week with 1-hour breaks?',
    answer:
      'With 09:00–17:00 and a 60-minute break each day: 7 hours × 5 = 35 hours.',
  },
  {
    question: 'Is the timer synced to wall time?',
    answer:
      'Yes—elapsed seconds come from performance timestamps, not from incrementing a rounded display.',
  },
];
