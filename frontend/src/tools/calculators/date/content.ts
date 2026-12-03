import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DATE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to', label: 'How to Use the Date/Duration Calculator' },
  { id: 'manual', label: 'How to Calculate Days Between Two Dates' },
  { id: 'applications', label: 'Common Applications' },
  { id: 'history', label: 'The Short History of Conventional Time' },
  { id: 'date-faq', label: 'Frequently Asked Questions' },
];

export const DATE_FAQS: readonly FAQItem[] = [
  {
    question: 'How is the first day calculated?',
    answer:
      'In duration mode the start date is day zero for exclusive totals; inclusive mode counts the end date as an extra calendar day.',
  },
  {
    question: 'How do I know if it is a leap year?',
    answer:
      'Divisible by 4, except century years must be divisible by 400 (Gregorian rule).',
  },
  {
    question: 'How do I calculate the number of days between two dates?',
    answer:
      'Use Duration between dates mode, or subtract dates with exclusive/inclusive day counting.',
  },
  {
    question: "What date is Father's Day?",
    answer:
      'It varies by country (often the third Sunday in June in the U.S.). Check a local calendar.',
  },
  {
    question: 'How do I add days to a date?',
    answer: 'Choose Add or subtract days mode (or Add or subtract time with Days).',
  },
  {
    question: 'How do I subtract days from a date?',
    answer: 'Select Subtract and enter the number of days.',
  },
  {
    question: 'How do I add weeks to a date?',
    answer: 'In Add or subtract time, enter Weeks (each week = 7 days).',
  },
  {
    question: 'How do I subtract weeks from a date?',
    answer: 'Choose Subtract and set Weeks.',
  },
  {
    question: 'How do I add months to a date?',
    answer:
      'Enter Months under Add; Jan 31 + 1 month clamps to the last day of February.',
  },
  {
    question: 'How do I subtract months from a date?',
    answer: 'Choose Subtract and enter Months with the same clamp rules.',
  },
  {
    question: 'How do I add years to a date?',
    answer:
      'Enter Years; Feb 29 + 1 year becomes Feb 28 in a non-leap destination year.',
  },
  {
    question: 'How do I calculate the number of working days between dates?',
    answer: 'Use the Business Days Calculator for weekend/holiday rules.',
  },
  {
    question: 'How many days are there in a year?',
    answer: '365 in a common year; 366 in a leap year.',
  },
  {
    question: 'How many days are there in a leap year?',
    answer: '366 days.',
  },
  {
    question: 'How many weeks are there in a year?',
    answer: 'About 52 weeks plus one or two days—not exactly 52.',
  },
  {
    question: 'How many days are there in February?',
    answer: '28 normally; 29 in a leap year.',
  },
  {
    question: 'What happens when adding one month to January 31?',
    answer: 'The result clamps to February 28, or February 29 in a leap year.',
  },
  {
    question: 'What happens when subtracting one month from March 31?',
    answer: 'It clamps to the last day of February for that year.',
  },
  {
    question: 'How do I calculate the date 90 days from today?',
    answer: 'Use Add or subtract days with Days = 90.',
  },
  {
    question: 'How do I calculate the date 100 days ago?',
    answer: 'Choose Subtract and Days = 100.',
  },
  {
    question: 'How do I calculate 6 months from a date?',
    answer: 'Add Months = 6 from that start date.',
  },
  {
    question: 'How many days are between two calendar dates?',
    answer:
      'Exclusive total days is the day difference; enable Include end date to count both endpoints.',
  },
  {
    question: 'Does the date calculator include the end date?',
    answer:
      'Only when Include end date is checked in duration mode (affects day-based totals).',
  },
  {
    question: 'What is the difference between inclusive and exclusive counting?',
    answer:
      'Exclusive counts the gap between dates; inclusive adds one for the end calendar day.',
  },
  {
    question: 'How many hours are between two dates?',
    answer: 'Date-only convention: total calendar days × 24.',
  },
  {
    question: 'How many minutes are between two dates?',
    answer: 'Date-only convention: total calendar days × 1,440.',
  },
  {
    question: 'How do leap years affect date calculations?',
    answer:
      'They insert February 29, changing month clamps and day totals across that span.',
  },
  {
    question: 'How do I calculate dates across different years?',
    answer: 'Enter any valid start/end spanning years—arithmetic handles year boundaries.',
  },
  {
    question: 'What is the Gregorian calendar?',
    answer:
      'The civil calendar with modern leap-year rules used by this calculator.',
  },
  {
    question: 'How do I calculate the number of months between two dates?',
    answer:
      'Duration mode reports completed calendar months (years×12 + remaining months).',
  },
  {
    question: 'Can I calculate dates in the past?',
    answer: 'Yes—use Subtract or pick past dates in duration mode.',
  },
  {
    question: 'Can I calculate dates in the future?',
    answer: 'Yes—use Add or future end dates.',
  },
  {
    question: 'Why can months have different numbers of days?',
    answer:
      'Gregorian months are 28–31 days long by definition—hence month clamp rules.',
  },
  {
    question: 'How accurate is an online date calculator?',
    answer:
      'Gregorian date-only math here is deterministic within years 1–9999 for the documented rules.',
  },
  {
    question: 'What is the difference between calendar days and business days?',
    answer:
      'Calendar days count every date; business days skip weekends/holidays under separate rules.',
  },
];
