import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DATE_OF_BIRTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'dob-from-age',
    label: 'How do I calculate the date of birth from the age?',
  },
  {
    id: 'age-from-dob',
    label: 'Calculation of age from date of birth',
  },
  {
    id: 'how-to-use',
    label: 'How to use our date of birth calculator',
  },
  {
    id: 'related',
    label: 'More than calculating the date of birth: age and date related tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DATE_OF_BIRTH_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I calculate the estimated date of birth from the age?',
    answer:
      'Start from the On (reference) date. Subtract years, then months, then days using calendar arithmetic (month-end clamp and leap years). Age in complete years alone cannot establish an exact birthday—use months and days when you have them, and treat year-only results as estimates.',
  },
  {
    question:
      'What is my birthday if my age is 25 years, 3 months, and 14 days?',
    answer:
      'On October 29, 2026: subtract 25 years → October 29, 2001; subtract 3 months → July 29, 2001; subtract 14 days → July 15, 2001. That estimated birth date depends on the supplied Y/M/D precision and the reference date.',
  },
  {
    question: 'How do I calculate my date of birth from age?',
    answer:
      'Enter the On date and your age (years, months, weeks, or days). The calculator subtracts that age with calendar-aware helpers. Prefer days or a full Y/M/D breakdown when you need a tighter estimate.',
  },
  {
    question: 'How do I calculate my exact age?',
    answer:
      'Enter your date of birth and the On date. Exact age is completed years, remaining months, and remaining days using calendar borrow (not days÷365).',
  },
  {
    question: 'How many days have I lived?',
    answer:
      'With a known date of birth, Total days is the exclusive UTC date-only span from birth to the On date.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer:
      'Yes—change the On date to any past (or future) reference date and keep your date of birth.',
  },
  {
    question: 'Can I calculate age in months?',
    answer:
      'Yes—enter Age with the mos unit to estimate a birth date, or read completed months from the exact-age breakdown when a date of birth is set.',
  },
  {
    question: 'Can I calculate age in days?',
    answer:
      'Yes—use the days unit for estimation, or read Total days when calculating age from a date of birth.',
  },
  {
    question: 'Does the calculator support leap years?',
    answer:
      'Yes. Invalid dates like Feb 30 are rejected; Feb 29 is accepted in leap years. Month-end clamp follows Gregorian lengths.',
  },
  {
    question: 'Can I estimate a date of birth from age in weeks?',
    answer:
      'Yes—select wks. Whole weeks subtract 7 calendar days each; a fractional week remainder converts to days.',
  },
  {
    question: 'Can I calculate age including hours and minutes?',
    answer:
      'Check Count hours and minutes. Totals use date-only day counts ×24 / ×1440 (no DST modeling)—useful for day-scale duration, not clock-time-of-birth precision.',
  },
  {
    question: 'Can I calculate my age at a future date?',
    answer:
      'Yes—set On to a future date with a known date of birth. The On date must not be earlier than the birth date.',
  },
];
