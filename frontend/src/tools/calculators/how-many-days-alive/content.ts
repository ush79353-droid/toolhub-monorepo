import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HMDA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate-days-alive',
    label: "How do you calculate how many days you've been alive?",
  },
  {
    id: 'life-milestones',
    label: 'Life milestones — How many years is 20,000 days?',
  },
  { id: 'days-alive-faq', label: 'FAQs' },
];

/** Approximate years = days / 365.25 (article reference). */
export const DAYS_TO_YEARS: readonly { days: number; years: string }[] = [
  { days: 1000, years: '2.7' },
  { days: 5000, years: '13.7' },
  { days: 10000, years: '27.4' },
  { days: 20000, years: '54.8' },
  { days: 30000, years: '82.1' },
  { days: 40000, years: '109.5' },
];

/** Approximate days ≈ years × 365.25 (article reference). */
export const YEARS_TO_DAYS: readonly { years: number; days: number }[] = [
  { years: 1, days: 365 },
  { years: 5, days: 1826 },
  { years: 10, days: 3652 },
  { years: 20, days: 7305 },
  { years: 30, days: 10958 },
  { years: 40, days: 14610 },
  { years: 50, days: 18262 },
  { years: 60, days: 21915 },
  { years: 70, days: 25567 },
  { years: 80, days: 29220 },
  { years: 90, days: 32872 },
  { years: 100, days: 36525 },
];

export const HMDA_FAQS: readonly FAQItem[] = [
  {
    question: 'How many years is 2000 days?',
    answer:
      'About 5.5 years (2000 ÷ 365.25 ≈ 5.48). The exact year span depends on leap days in the specific interval.',
  },
  {
    question: 'How many days are in 50 years?',
    answer:
      'Approximately 18,262 days using a 365.25-day mean year. Exact calendar days between two dates depend on leap years in that span (often 18,262 or 18,263).',
  },
  {
    question: "How many days have I been alive if I'm 14?",
    answer:
      'It depends on your birth date and the calculation date. Fourteen calendar years usually contain about 5,113–5,114 elapsed days depending on leap days. Enter both dates for an exact count.',
  },
  {
    question: "How many days have I been alive if I'm 11?",
    answer:
      'An eleven-year period typically contains about 4,017–4,018 days depending on leap years. Use this calculator with your birth date for the exact number.',
  },
  {
    question: 'How do I calculate how many days I have been alive?',
    answer:
      'Subtract your birth date from the calculation date using exclusive calendar days (same day → 0). This tool does that with leap-year-aware UTC day arithmetic.',
  },
  {
    question: 'Do leap years count?',
    answer:
      'Yes. February 29 days that fall between your birth date and calculation date are included automatically.',
  },
  {
    question: 'Does the calculator include my birth date?',
    answer:
      'No. It reports elapsed days after birth. Born on Jan 1 and calculating on Jan 2 yields 1 day, not 2.',
  },
  {
    question: 'How many weeks have I been alive?',
    answer:
      'Complete weeks = floor(total days ÷ 7), with remainder days shown in the result breakdown.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer:
      'Yes. Set Calculate age on to any date on or after your birth date.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer:
      'Yes, as long as the calculation date is not earlier than your birth date.',
  },
];
