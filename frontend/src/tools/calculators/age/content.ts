import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is My Age?' },
  { id: 'how-old-today', label: 'How Old Am I Today?' },
  { id: 'from-dob', label: 'Calculate Age From Date of Birth' },
  { id: 'units', label: 'Days, Weeks, Months, and Years' },
  { id: '2050', label: 'How Old Will I Be in 2050?' },
  { id: '1998', label: 'If You Were Born in 1998' },
  { id: '15-years', label: 'How Many Days Are in 15 Years?' },
  { id: 'manual', label: 'Calculate Exact Age Manually' },
  { id: 'two-dates', label: 'Age Between Two Dates' },
  { id: 'months', label: 'Age in Months' },
  { id: 'days', label: 'Age in Days' },
  { id: 'leap', label: 'How Leap Years Affect Age' },
  { id: 'next-bday', label: 'Calculate Your Next Birthday' },
  { id: 'future', label: 'Age on a Future Date' },
  { id: 'past', label: 'Age on a Past Date' },
  { id: 'completed', label: 'Calendar Years vs Completed Years' },
  { id: 'lived', label: 'Total Days Lived' },
  { id: 'weeks', label: 'Age in Weeks' },
  { id: 'hours', label: 'Age in Hours' },
  { id: 'age-faq', label: 'Frequently Asked Questions' },
];

export const AGE_FAQS: readonly FAQItem[] = [
  {
    question: 'How many days have I been alive?',
    answer:
      'Count calendar days from your birth date to the calculation date (exclusive by default). Enable Include end date to add one day for an inclusive span.',
  },
  {
    question: 'How many months old am I?',
    answer:
      'Completed calendar months equal years×12 + remaining months from exact age. Leftover days are shown separately.',
  },
  {
    question: 'How old am I in years?',
    answer:
      'Completed calendar years are the year component of exact age. Decimal years (days÷365.2425) are labeled as approximate.',
  },
  {
    question: 'How do I calculate my exact age?',
    answer:
      'Subtract birth date from the as-of date with calendar borrow for months and days—not by dividing milliseconds by an average year.',
  },
  {
    question: 'How do I calculate my age from my date of birth?',
    answer:
      'Enter your date of birth and the date you want age on. The result updates automatically.',
  },
  {
    question: 'How many days are in one year?',
    answer:
      'Common years have 365 days; leap years have 366. Age totals count actual calendar days between dates.',
  },
  {
    question: 'How many weeks are in one year?',
    answer:
      'About 52 weeks (365÷7 ≈ 52.14). This tool reports floor(totalDays÷7) plus leftover days.',
  },
  {
    question: 'How do leap years affect age calculations?',
    answer:
      'Leap days are included in total-day counts and change February’s length when borrowing days for exact age.',
  },
  {
    question: 'How do I calculate age between two dates?',
    answer:
      'Treat the earlier date as birth and the later as Calculate age on. The calculation date must not be earlier than birth.',
  },
  {
    question: 'How old will I be next year?',
    answer:
      'Set Calculate age on to the same month/day next year, or read Age on next birthday from the results.',
  },
  {
    question: 'How old will I be in 2050?',
    answer:
      'Set the calculation date to a day in 2050 (for example your birthday in 2050) and read exact age.',
  },
  {
    question: 'How old was I in 2000?',
    answer:
      'Set Calculate age on to a date in 2000 on or after your birth date to see historical age.',
  },
  {
    question: 'How many days until my next birthday?',
    answer:
      'The Next birthday card shows days remaining from the calculation date. If today is your birthday, it shows 0.',
  },
  {
    question: 'How many hours have I lived?',
    answer:
      'Hours = total days × 24 using a date-only convention (no daylight-saving adjustment).',
  },
  {
    question: 'How many minutes have I lived?',
    answer: 'Minutes = total days × 1,440.',
  },
  {
    question: 'How many seconds have I lived?',
    answer: 'Seconds = total days × 86,400.',
  },
  {
    question: 'How do I calculate age in months?',
    answer:
      'Choose Completed months in Show results in, or read Completed months in the metrics.',
  },
  {
    question: 'How do I calculate age in weeks?',
    answer: 'Choose Weeks in the result format; leftover days appear when present.',
  },
  {
    question: 'How do I calculate age in days?',
    answer:
      'Choose Days, or read Total days. Toggle Include end date if you want an inclusive count.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer: 'Yes—set Calculate age on to any future calendar date.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer:
      'Yes, as long as that date is on or after your date of birth.',
  },
  {
    question: 'What happens if I was born on February 29?',
    answer:
      'Exact age uses normal calendar borrow. In non-leap years the observed anniversary for next-birthday is March 1.',
  },
  {
    question: 'How accurate is an online age calculator?',
    answer:
      'This tool is accurate for calendar Y/M/D and date-only day totals when dates are valid. It does not use birth time of day.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer: 'Yes—for month lengths, total days, and Feb 29 anniversary handling.',
  },
  {
    question: 'What is the difference between chronological age and completed age?',
    answer:
      'Completed (calendar) age is whole years, months, and days finished. Chronological time lived can also be expressed as total days or approximate decimal years.',
  },
  {
    question: 'How do I calculate my next birthday?',
    answer:
      'The next anniversary on or after the calculation date is shown with weekday and age you will turn.',
  },
  {
    question: 'How do I find the weekday I was born?',
    answer:
      'Open More details—the weekday of birth is listed (UTC date-only weekday).',
  },
  {
    question: 'Can I calculate age without knowing the exact birth time?',
    answer:
      'Yes. This calculator is date-only and does not require a birth time.',
  },
  {
    question: 'Does including the end date change the result?',
    answer:
      'It adds one day to total-day-based figures (days/weeks/hours/minutes/seconds). Exact Y/M/D calendar age is unchanged.',
  },
  {
    question: 'Is the Age Calculator free?',
    answer: 'Yes—free to use on Omega Calculators.',
  },
  {
    question: 'Can I calculate another person’s age?',
    answer: 'Yes—enter their date of birth and the as-of date you care about.',
  },
  {
    question: 'How do I calculate age in decimal years?',
    answer:
      'Choose Years (approx decimal). It is total days ÷ 365.2425 and is labeled as approximate.',
  },
  {
    question: 'How many days are in 15 years?',
    answer:
      'It depends which 15 calendar years you span (leap days vary). Sum the actual days between the two dates rather than using 15×365.',
  },
  {
    question: 'Can I calculate age between dates in different years?',
    answer: 'Yes—that is the normal case for anyone older than one year.',
  },
  {
    question: 'How do different month lengths affect age calculations?',
    answer:
      'When borrowing days for exact age, the length of the intervening month (28–31) is used so month-end births stay consistent.',
  },
];
