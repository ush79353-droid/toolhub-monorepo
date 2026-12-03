import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Baby Age Calculator?' },
  { id: 'why', label: 'Why Baby Month Charts Matter' },
  { id: 'how-to', label: 'How to Use the Baby Age Calculator' },
  { id: 'days', label: 'Baby Age in Days' },
  { id: 'weeks', label: 'How Many Weeks Old Is My Baby?' },
  { id: 'months', label: 'How Many Months Old Is My Baby?' },
  { id: 'weeks-to-months', label: 'Weeks to Months' },
  { id: 'calendar', label: 'Baby Month Calendar' },
  { id: 'milestones', label: 'Baby Development Milestones' },
  { id: 'birthday', label: 'First Birthday' },
  { id: 'leap', label: 'Leap Years and Baby Age' },
  { id: 'manual', label: 'Calculate Manually' },
  { id: 'ba-faq', label: 'Frequently Asked Questions' },
];

export const BA_FAQS: readonly FAQItem[] = [
  {
    question: 'How old is an 18-month-old baby?',
    answer: '18 completed months—about 1 year and 6 months chronological age.',
  },
  {
    question: 'How many weeks old is an 8-month-old baby?',
    answer:
      'It depends on exact dates. Roughly 8×30.4 ≈ 243 days ≈ 34–35 weeks; use the calculator for the true week count.',
  },
  {
    question: 'How many weeks are in 13 months?',
    answer:
      'About 56–57 weeks depending on which calendar months you span. Prefer day counting over fixed averages.',
  },
  {
    question: 'How many months are in two years?',
    answer: '24 completed months when measured on the same calendar day two years later.',
  },
  {
    question: 'How do I calculate baby age in weeks to months?',
    answer:
      'Convert weeks to days (×7), then use calendar months from the birthdate—or read both totals from this tool.',
  },
  {
    question: 'How old is my baby today?',
    answer: 'Enter the birthdate; results use today’s local date automatically.',
  },
  {
    question: 'How many days old is my baby?',
    answer: 'Total days is the exclusive calendar-day difference from birth to today.',
  },
  {
    question: 'How many weeks old is my newborn?',
    answer: '⌊total days ÷ 7⌋ completed weeks, plus leftover days.',
  },
  {
    question: 'How many months old is my baby?',
    answer: 'Completed calendar months (years×12 + remaining months), not days÷30.',
  },
  {
    question: "How do I calculate my baby's exact age?",
    answer:
      'Subtract birthdate from today with calendar borrow for months and days.',
  },
  {
    question: "How many days are in a baby's first month?",
    answer:
      'From birthdate to the same day next month (or month-end if that day does not exist).',
  },
  {
    question: 'When does a baby turn one month old?',
    answer: 'On the first monthly milestone date in the baby month calendar.',
  },
  {
    question: 'When does a baby turn six months old?',
    answer: 'On the six-month milestone date generated from the birthdate.',
  },
  {
    question: 'When does a baby turn one year old?',
    answer: 'On the first birthday—the 12-month milestone.',
  },
  {
    question: 'How many weeks are in six months?',
    answer: 'Roughly 26 weeks; exact weeks depend on the actual day span.',
  },
  {
    question: 'How many days are in 12 months?',
    answer: 'Usually 365 or 366 from birthday to first birthday (leap years).',
  },
  {
    question: 'How many months are in 52 weeks?',
    answer: 'About 12 calendar months; 52 weeks is 364 days, just under a year.',
  },
  {
    question: "How do I calculate a baby's age manually?",
    answer:
      'Count calendar years, then months, then days; or count total days and divide by 7 for weeks.',
  },
  {
    question: 'What is a baby month calendar?',
    answer:
      'A list of dates when the baby reaches each monthly age (1, 2, 3… months) from the birthdate.',
  },
  {
    question: 'How do I create a baby month calendar?',
    answer:
      'Add one calendar month at a time from the birthdate, clamping to month-end when needed.',
  },
  {
    question: 'What is the difference between chronological age and corrected age?',
    answer:
      'Chronological age starts at birth. Corrected (adjusted) age accounts for prematurity—use a dedicated adjusted-age tool for that.',
  },
  {
    question: 'How do leap years affect baby age?',
    answer:
      'They add a day to February and change total-day and first-birthday spans that include Feb 29.',
  },
  {
    question: 'What happens if my baby was born on February 29?',
    answer:
      'Exact age uses normal calendar rules. Birthday observances in non-leap years follow March 1 in Omega’s shared convention.',
  },
  {
    question: 'How many days until my baby is 100 days old?',
    answer: 'max(0, 100 − total days lived so far). Shown under day milestones.',
  },
  {
    question: "How many days until my baby's first birthday?",
    answer: 'Days until the next birthday occurrence after today.',
  },
  {
    question: 'How many months is 18 weeks?',
    answer: 'About 4 calendar months (18×7 = 126 days), depending on start date.',
  },
  {
    question: 'How many weeks is 9 months?',
    answer: 'Roughly 39 weeks; use total days÷7 from the birthdate for precision.',
  },
  {
    question: 'How many days are in 40 weeks?',
    answer: 'Exactly 280 days.',
  },
  {
    question: 'How many months old is a 365-day-old baby?',
    answer:
      'Usually 11–12 completed months depending on the birthdate; not automatically “12 months.”',
  },
  {
    question: 'What age is considered a newborn?',
    answer:
      'Often the first 28 days of life in pediatric contexts—educational, not a diagnosis label.',
  },
  {
    question: 'When do babies reach six-month milestones?',
    answer:
      'Around six months of chronological age for many skills, but ranges vary—ask a pediatrician about concerns.',
  },
  {
    question: 'Why is tracking baby age important?',
    answer:
      'It helps with well-visit timing, feeding guidance, and celebrating milestones.',
  },
  {
    question: 'Can I calculate baby age using a future date?',
    answer: 'No—birthdates in the future are rejected.',
  },
  {
    question: 'Does this calculator account for leap years?',
    answer: 'Yes, in calendar age and total-day counts.',
  },
  {
    question: 'Is baby age calculated using 30-day months?',
    answer:
      'No for completed months. Decimal months may use 30.4375 days as an approximation only.',
  },
  {
    question: 'What is the difference between baby age in weeks and months?',
    answer:
      'Weeks come from total days÷7. Months are calendar completed months from the birthdate.',
  },
  {
    question: "How do I calculate my baby's next monthly milestone?",
    answer:
      'Find the next calendar month-add from birth that is on or after today; the tool lists days remaining.',
  },
];
