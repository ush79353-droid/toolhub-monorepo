import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIRTH_YEAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How do I calculate the year of birth from the age and date?',
  },
  {
    id: 'famous-birth-years',
    label: 'Famous birth years: an example of calculations of the birth year',
  },
  {
    id: 'other-calculators',
    label: 'Other age related calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const BIRTH_YEAR_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I calculate my birth year from my age and the current date?',
    answer:
      'If the chosen date is on or after your birthday: birth year = year − age. If it is before your birthday: birth year = year − age − 1. Select the matching radio option.',
  },
  {
    question: "What is my birth year in 2023 if I'm 52?",
    answer:
      'On or after your birthday in 2023 → 2023 − 52 = 1971. Before your birthday in 2023 → 2023 − 52 − 1 = 1970. The birthday relation changes the answer.',
  },
  {
    question: 'How do I calculate my birth year without knowing my birthday?',
    answer:
      'You need at least whether the reference date falls before or on/after the birthday for a years-based estimate. Without that, two adjacent years remain possible.',
  },
  {
    question: 'What is the difference between birth year and age?',
    answer:
      'Age is completed years (and optionally months/days) as of a date. Birth year is the calendar year of birth; converting between them depends on whether that year’s birthday has occurred.',
  },
  {
    question: 'How accurate is a birth year calculator?',
    answer:
      'Years and months modes are estimates that depend on birthday status. Days mode extracts the year after exact calendar-day subtraction of the supplied age in days—still only as accurate as those inputs.',
  },
  {
    question: 'Can I calculate birth year using age in months?',
    answer:
      'Yes—months are converted with floor(months ÷ 12) as completed years, then the birthday relation is applied. This is approximate.',
  },
  {
    question: 'Can I calculate birth year using age in days?',
    answer:
      'Yes—subtract the elapsed days from the reference date and take that date’s year. Leap years are handled by calendar arithmetic.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Days mode uses Gregorian calendar-day subtraction (including leap days). Years/months modes use year arithmetic plus the birthday radios.',
  },
  {
    question:
      'Why does my birth year change when I select a different birthday option?',
    answer:
      'Completed age means the birthday has or has not yet occurred. Switching “before” vs “on or after” changes whether you subtract one extra year.',
  },
  {
    question: 'Can I calculate my birth year for a past date?',
    answer:
      'Yes—set On… to any valid past (or future) reference date and enter the age as of that date.',
  },
];
