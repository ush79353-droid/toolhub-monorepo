import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-day-born',
    label:
      'What day of the week was I born? What day of the week is April 8, 2024?',
  },
  { id: 'weekday-origins', label: 'Days of the week origin' },
  { id: 'related-date-tools', label: 'Other Time & Date calculators' },
];

export const DOW_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find what day of the week a date falls on?',
    answer:
      'Select the date in the calculator. The Gregorian weekday appears automatically using UTC date-only arithmetic.',
  },
  {
    question: 'What day of the week was April 8, 2024?',
    answer: 'April 8, 2024 was a Monday.',
  },
  {
    question: 'What day of the week is December 4, 2026?',
    answer: 'December 4, 2026 is a Friday.',
  },
  {
    question: 'Does the calculator handle leap years?',
    answer:
      'Yes. February 29 is accepted only in Gregorian leap years (divisible by 400, or by 4 but not by 100).',
  },
  {
    question: 'Will my timezone change the weekday?',
    answer:
      'No. The engine uses UTC date components for the selected calendar day, so local midnight offsets do not shift the weekday.',
  },
  {
    question: 'Does this convert Julian to Gregorian calendars?',
    answer:
      'No. Results assume the proleptic Gregorian calendar for the entered year–month–day. Historical Julian reform dates are not converted.',
  },
];

export const WEEKDAY_ORIGINS: readonly {
  planet: string;
  latin: string;
  association: string;
  english: string;
}[] = [
  {
    planet: 'Moon',
    latin: 'Dies Lunae',
    association: "Moon's day",
    english: 'Monday',
  },
  {
    planet: 'Mars',
    latin: 'Dies Martis',
    association: "Mars' day",
    english: 'Tuesday',
  },
  {
    planet: 'Mercury',
    latin: 'Dies Mercurii',
    association: "Mercury's day",
    english: 'Wednesday',
  },
  {
    planet: 'Jupiter',
    latin: 'Dies Jovis',
    association: "Jupiter's day",
    english: 'Thursday',
  },
  {
    planet: 'Venus',
    latin: 'Dies Veneris',
    association: "Venus' day",
    english: 'Friday',
  },
  {
    planet: 'Saturn',
    latin: 'Dies Saturni',
    association: "Saturn's day",
    english: 'Saturday',
  },
  {
    planet: 'Sun',
    latin: 'Dies Solis',
    association: "Sun's day",
    english: 'Sunday',
  },
];
