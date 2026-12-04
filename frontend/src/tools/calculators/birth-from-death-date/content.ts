import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIRTH_FROM_DEATH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label:
      'How to calculate the birth date from the death date and age at death',
  },
  {
    id: 'other-calculators',
    label: 'Other age and birth date related calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const BIRTH_FROM_DEATH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the birth date from the death date?',
    answer:
      'Enter the death date and the age at death, choose years, months, or days, then read the estimated (or day-exact) birth date. The calculator subtracts that age from the death date using calendar arithmetic.',
  },
  {
    question: 'What is the birth date of Queen Elizabeth II?',
    answer:
      'Historically verified: Queen Elizabeth II was born on 21 April 1926 and died on 8 September 2022 at age 96. Use those known dates—do not treat a years-only estimate as a substitute for vital records.',
  },
  {
    question: 'Can I find the date of birth from the age in years?',
    answer:
      'Completed years alone usually give an approximate anniversary-style date (death date minus N years), not a unique exact DOB. The true birth date can fall across a year-long range of possibilities.',
  },
  {
    question: 'How do I calculate birth year from death year?',
    answer:
      'Roughly birth year ≈ death year − age in completed years, with care for whether the birthday had occurred that year. Prefer full dates when available.',
  },
  {
    question: 'Can I calculate a birth date using age in days?',
    answer:
      'Yes—select Days and enter elapsed days. Birth Date = Death Date − Age in Days using exact calendar-day subtraction.',
  },
  {
    question: 'What happens when the person was born on February 29?',
    answer:
      'Leap-day births are handled through Gregorian month lengths and month-end clamping when subtracting years or months. Day-based ages remain exact elapsed days.',
  },
  {
    question: 'Does this calculator account for leap years?',
    answer:
      'Yes. Calendar-year/month subtraction and day counts follow Gregorian leap rules via Omega’s shared date helpers.',
  },
  {
    question: 'Can I enter age in months?',
    answer:
      'Yes—choose Months to subtract calendar months with month-end clamp (e.g., March 31 minus one month → February 28/29).',
  },
  {
    question: 'How accurate is the estimated birth date?',
    answer:
      'Day-based ages are exact for the numbers supplied. Years or months alone are estimates and should not be treated as verified vital-record birth dates.',
  },
  {
    question: 'Can I calculate age at death using a birth date?',
    answer:
      'This panel estimates birth from death + age. For chronological age between two dates, use the Age Calculator or Age in Years / Months / Days tools.',
  },
  {
    question:
      'Can I calculate the birth date using years, months, and days?',
    answer:
      'The on-page unit selector uses one unit at a time. Combined years→months→days sequential subtraction is documented below and implemented in the shared calendar helpers (days, then months, then years).',
  },
];
