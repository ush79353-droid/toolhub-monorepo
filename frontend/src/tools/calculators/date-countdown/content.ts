import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DATE_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How to calculate the countdown from a date to another',
  },
  {
    id: 'adding-time',
    label: 'Refining the countdown between dates: adding the time',
  },
  {
    id: 'examples',
    label: 'Example of calculating a countdown and timer to date',
  },
  {
    id: 'related',
    label: 'More than calculating the countdown to any date',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DATE_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do you calculate the countdown from a date to any other day?',
    answer:
      'Enter the starting From date/time and the target To date/time. The calculator subtracts timestamps for days/hours/minutes/seconds and uses calendar exact-age borrow for years/months/days. Leap years and month lengths are handled in the calendar breakdown.',
  },
  {
    question:
      'How long is the countdown between the dates of the equinoxes?',
    answer:
      'Equinox intervals depend on the exact astronomical date and time for a given year. Enter those verified instants here—do not treat a fixed “~91 days” as a universal exact value.',
  },
  {
    question: 'How do I calculate the days between two dates?',
    answer:
      'Set From and To. Whole days appear in the Days unit; Total days shows the fractional day span from the exact timestamps.',
  },
  {
    question: 'Can I calculate the hours between two dates?',
    answer:
      'Yes—Total hours (and the Hours unit within the day span) update automatically.',
  },
  {
    question: 'Can I calculate a countdown in seconds?',
    answer:
      'Yes—the Seconds unit and Total seconds are both shown.',
  },
  {
    question: 'Does the calculator support leap years?',
    answer:
      'Yes. Invalid dates like Feb 30 are rejected; Feb 29 is accepted in leap years. Calendar Y/M/D uses Omega’s exact-age borrow.',
  },
  {
    question: 'Does the calculator include time of day?',
    answer:
      'Yes. Both fields are full date-time inputs, so hours/minutes/seconds affect the countdown.',
  },
  {
    question: 'Can I calculate the time between past dates?',
    answer:
      'Yes. If To is earlier than From, the result is labeled as elapsed duration.',
  },
  {
    question: 'How are months calculated?',
    answer:
      'Calendar months use completed-month borrow (not days÷30), matching Omega’s chronological age helpers.',
  },
  {
    question:
      'What happens if the target date is earlier than the starting date?',
    answer:
      'The calculator still computes the absolute duration and marks it as past/elapsed.',
  },
  {
    question: 'Does the calculator account for different month lengths?',
    answer:
      'Yes, in the calendar years/months/days breakdown via month-length-aware borrowing.',
  },
];
