import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'glance', label: 'Birthday Calculator at a Glance' },
  { id: 'how-to', label: 'How to Use the Birthday Calculator' },
  { id: 'other-ways', label: 'Other Ways to Use a Date of Birth Calculator' },
  { id: 'when-born', label: 'When Was I Born?' },
  { id: '14th', label: 'When Was My 14th Birthday?' },
  { id: '10000', label: 'When Was I 10,000 Days Old?' },
  { id: '100', label: 'When Will I Be 100 Years Old?' },
  { id: '22nd', label: 'Living to the 22nd Century' },
  { id: 'ancient', label: 'Ancient Roots of Birthday Traditions' },
  { id: 'bd-faq', label: 'Frequently Asked Questions' },
];

export const BD_FAQS: readonly FAQItem[] = [
  {
    question: 'How old am I today?',
    answer:
      'Enter your date of birth and leave as-of as today; the calculator shows calendar years, months, and days.',
  },
  {
    question: 'How do I calculate my exact age?',
    answer:
      'Subtract birthdate from the as-of date with calendar borrow for months and days—not a fixed 365-day year.',
  },
  {
    question: 'How many days old am I?',
    answer:
      'Total days is the exclusive calendar-day difference from birth to the as-of date.',
  },
  {
    question: 'How many months old am I?',
    answer: 'Completed months = years×12 + remaining months in the exact age.',
  },
  {
    question: 'How many weeks old am I?',
    answer: '⌊total days ÷ 7⌋ completed weeks, plus leftover days.',
  },
  {
    question: 'How many hours have I been alive?',
    answer:
      'Without time precision: days×24. With time precision: local birth time vs the as-of clock policy.',
  },
  {
    question: 'How many minutes have I been alive?',
    answer:
      'Without time precision: days×1,440. With time precision: floor of elapsed milliseconds ÷ 60,000.',
  },
  {
    question: 'How many days until my next birthday?',
    answer:
      'Count calendar days from the as-of date to the next observed birthday date.',
  },
  {
    question: 'When is my next birthday?',
    answer:
      'The next occurrence of your birth month/day on or after the as-of date (Feb 29 → Feb 28 in non-leap years here).',
  },
  {
    question: 'How do I calculate my age on a specific date?',
    answer: 'Set the as-of date to that historical or future date and read the age.',
  },
  {
    question: 'How do I calculate my age in years and months?',
    answer:
      'Use the default years/months/days display, or pick Months for completed months only.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer: 'Yes—set as-of to a future date on or after your birthdate.',
  },
  {
    question: 'How do I find the day of the week I was born?',
    answer:
      'The result details show the weekday of your birthdate (UTC date-only weekday).',
  },
  {
    question: 'How do I calculate my 14th birthday?',
    answer: 'Add 14 years to your birth year, keeping month/day (with the Feb 29 rule).',
  },
  {
    question: 'How do I calculate my 18th birthday?',
    answer: 'Same as any milestone: birth year + 18 with the observed anniversary date.',
  },
  {
    question: 'How do I calculate my 21st birthday?',
    answer: 'Birth year + 21 on the observed anniversary date.',
  },
  {
    question: 'How do I calculate my 100th birthday?',
    answer: 'Birth year + 100; Feb 29 births use Feb 28 if that year is not a leap year.',
  },
  {
    question: 'How many days are in my current age?',
    answer: 'Use the total days metric for elapsed calendar days since birth.',
  },
  {
    question: 'Does a leap year affect my age?',
    answer:
      'Yes—February 29 adds a calendar day in leap years and changes some anniversary dates.',
  },
  {
    question: 'How do birthdays on February 29 work?',
    answer:
      'This calculator observes February 28 in non-leap years while keeping Feb 29 as the true birth date.',
  },
  {
    question: 'How do I calculate my age if I was born on February 29?',
    answer:
      'Exact age still uses calendar math; next birthday uses Feb 28 when the year is not a leap year.',
  },
  {
    question: 'How many days are in a birthday year?',
    answer:
      'Usually 365 days from one birthday to the next; 366 when a Feb 29 falls in that span.',
  },
  {
    question: 'How do I find my birth date if I know my age?',
    answer:
      'Work backward from a known as-of date by subtracting years/months/days—results are estimates if months vary.',
  },
  {
    question: 'How many days have I been alive?',
    answer: 'Same as total days old: exclusive day difference from birth to as-of.',
  },
  {
    question: 'What is the difference between chronological age and biological age?',
    answer:
      'Chronological age is calendar time since birth. Biological age estimates physiological aging and is outside this tool.',
  },
  {
    question: 'How do I calculate age in months?',
    answer: 'Choose the Months unit to show completed calendar months.',
  },
  {
    question: 'How do I calculate age in weeks?',
    answer: 'Choose Weeks; it shows ⌊days÷7⌋ plus remainder days.',
  },
  {
    question: 'Can I calculate age including hours and minutes?',
    answer:
      'Yes—enable “Count hours and minutes?” and enter your time of birth.',
  },
  {
    question: 'How old will I be in 2050?',
    answer: 'Set as-of to a date in 2050 (for example your birthday that year) and read the age.',
  },
  {
    question: 'When will I turn 100?',
    answer: 'On your 100th observed birthday: birth year + 100 with the Feb 29 rule.',
  },
  {
    question: 'How many days until I am 10,000 days old?',
    answer:
      'Find the date that is 10,000 days after birth, then count days from today to that date.',
  },
  {
    question: 'How accurate is an online birthday calculator?',
    answer:
      'Calendar Y/M/D and day counts here are deterministic; time precision depends on the local clock policy stated in the notes.',
  },
  {
    question: "Can I calculate someone else's age?",
    answer: 'Yes—enter their birthdate and as-of date. Share only with consent.',
  },
  {
    question: 'What happens if the birth date is in the future?',
    answer: 'The calculator rejects future birthdates and will not compute age.',
  },
];
