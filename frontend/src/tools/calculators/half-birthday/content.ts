import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is a half birthday?' },
  { id: 'how-calc', label: 'How to calculate your half birthday' },
  { id: 'how-to', label: 'How to use this calculator' },
  { id: 'considerations', label: 'Important date calculation considerations' },
  { id: 'hb-faq', label: 'Frequently Asked Questions' },
];

export const HB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a half birthday?',
    answer:
      'A half birthday is the calendar date six months after your birthday—March 15 maps to September 15, for example.',
  },
  {
    question: 'How do I calculate my half birthday?',
    answer:
      'Add six calendar months to your birth month and day. If that day does not exist in the target month, use the last day of that month.',
  },
  {
    question: 'How many days are in half a year?',
    answer:
      'It varies. Six calendar months can span about 181–184 days depending on the months and leap days involved—not a fixed 182.',
  },
  {
    question: 'Do half birthdays change in leap years?',
    answer:
      'The month/day pattern stays the same, but February half birthdays (from August 31 births) become Feb 29 in leap years and Feb 28 otherwise.',
  },
  {
    question: 'What is my half birthday if I was born on October 15?',
    answer: 'April 15—the next upcoming April 15 after today.',
  },
  {
    question: 'What is my half birthday if I was born on February 29?',
    answer:
      'Six calendar months later is August 29. Your next full birthday uses Feb 28 in non-leap years (same convention as our Birthday Calculator).',
  },
  {
    question: 'Why do people celebrate half birthdays?',
    answer:
      'Extra celebrations for children with school-break birthdays, mid-year milestones, or personal fun—not a legal age change.',
  },
  {
    question: 'Is a half birthday exactly 182 days?',
    answer:
      'No. This calculator adds six calendar months, which is not the same as adding a fixed number of days.',
  },
  {
    question: 'What if I was born on January 31?',
    answer: 'Your half birthday is July 31.',
  },
  {
    question: 'What if I was born on August 31?',
    answer:
      'Your half birthday falls at the end of February—Feb 28 or Feb 29 in a leap year.',
  },
  {
    question: 'How is the next half birthday chosen?',
    answer:
      'We take this year’s half-birthday date; if it has already passed, we use next year’s occurrence.',
  },
  {
    question: 'How is the next birthday calculated?',
    answer:
      'Same idea for your birth month/day, with Feb 29 → Feb 28 in non-leap years.',
  },
  {
    question: 'Can I enter a future date of birth?',
    answer: 'No—future birth dates are rejected.',
  },
  {
    question: 'Does the calculator use my local date?',
    answer: 'Yes. “Today” is your device’s local calendar date.',
  },
  {
    question: 'What happens if today is my half birthday?',
    answer: 'That date is shown as next half birthday with 0 days remaining.',
  },
  {
    question: 'What happens if today is my birthday?',
    answer: 'Next birthday is today (0 days until).',
  },
  {
    question: 'Is half birthday the same worldwide?',
    answer:
      'The six-calendar-month convention is common but informal—always check local customs if it matters.',
  },
  {
    question: 'Can I share my results?',
    answer:
      'Yes—Share result copies your birth date, next half birthday, and next birthday.',
  },
  {
    question: 'What does Reload do?',
    answer: 'Recalculates against today’s local date using your current inputs.',
  },
  {
    question: 'What does Clear do?',
    answer: 'Clears the birth date and results.',
  },
  {
    question: 'Why not use JavaScript Date month overflow?',
    answer:
      'Overflow can turn Jan 31 + 1 month into March 3. We clamp to the last valid day instead.',
  },
  {
    question: 'How is this different from the Birthday Calculator?',
    answer:
      'Birthday Calculator focuses on age and countdowns; this tool centers on the half-birthday date.',
  },
  {
    question: 'How is this different from Date To Date?',
    answer:
      'Date To Date measures spans between two dates; Half Birthday finds a recurring six-month anniversary.',
  },
  {
    question: 'Does timezone change the result?',
    answer:
      'We use date-only local calendar strings, avoiding UTC midnight shifts.',
  },
  {
    question: 'Can historical birth dates be used?',
    answer: 'Yes—any valid Gregorian date on or before today.',
  },
  {
    question: 'What if my half birthday and birthday are close?',
    answer:
      'That is normal when your birthday is near a six-month boundary—both dates are shown independently.',
  },
  {
    question: 'Is celebrating a half birthday legally meaningful?',
    answer: 'No. It is a social or personal celebration only.',
  },
  {
    question: 'How accurate is the month-end rule?',
    answer:
      'It matches common civil calendar software: keep the day when possible, otherwise use month-end.',
  },
  {
    question: 'What is an example for March 15?',
    answer: 'Half birthday is September 15.',
  },
  {
    question: 'What is an example for October 15?',
    answer: 'Half birthday is April 15 of the following half-year cycle.',
  },
  {
    question: 'Where can I count days until the date?',
    answer:
      'Use the Day Counter or Date To Date Calculator with the dates this tool returns.',
  },
  {
    question: 'Does the calculator store my birth date?',
    answer: 'Calculations run in your browser; sharing only includes what you choose to share.',
  },
  {
    question: 'Why show both half birthday and birthday?',
    answer:
      'So you can plan mid-year and full-year celebrations from one birth date entry.',
  },
  {
    question: 'What if the date picker rejects my entry?',
    answer:
      'Use a real calendar date (e.g., not February 30). Impossible dates are invalid.',
  },
  {
    question: 'Is six months always half a year?',
    answer:
      'In calendar terms yes for month counting; in exact day counts, half a tropical year is different.',
  },
];
