import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIME_UNTIL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How do you exactly calculate how much time until a date?',
  },
  {
    id: 'complete-countdown',
    label:
      'Complete countdown for the time until a date: calculate time left until a date in hours, minutes, and seconds',
  },
  {
    id: 'spaghetti',
    label: 'Calculate how much time left until spaghetti will go bad',
  },
  {
    id: 'related',
    label: 'Other countdowns of time until specific dates and events',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const TIME_UNTIL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the time until a date?',
    answer:
      'Find the current or starting date/time, identify the target date/time, subtract starting from target, then convert the millisecond difference into days, hours, minutes, and seconds.',
  },
  {
    question:
      'How do I calculate how much time until Christmas from Halloween?',
    answer:
      'Use October 31 as the starting date and December 25 as the target in the same year (or the next Christmas if Halloween has passed). The exact day count depends on the year; include times of day if you need hours and minutes as well.',
  },
  {
    question: 'How many days until a specific date?',
    answer:
      'It depends on your From and To values. Enter both date/times; the Days unit shows whole days from the millisecond span.',
  },
  {
    question: 'Can I calculate hours until an event?',
    answer:
      'Yes. Total hours is the full millisecond difference ÷ 3,600,000. The Hours unit shows remaining hours after whole days.',
  },
  {
    question: 'Can I calculate minutes and seconds until a date?',
    answer:
      'Yes. Total minutes and total seconds are shown alongside the D/H/M/S breakdown.',
  },
  {
    question: 'Does this calculator support past dates?',
    answer:
      'Yes. You can enter historical ranges, but if To is earlier than From the result reports that the selected date has already passed—it does not show a positive future countdown.',
  },
  {
    question: 'Can I calculate the time until a birthday?',
    answer:
      'Yes. Set From to now (or another start) and To to the upcoming birthday date and time.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. It uses actual local calendar timestamps, so February 29 and month lengths affect the elapsed span when those dates fall between From and To.',
  },
];
