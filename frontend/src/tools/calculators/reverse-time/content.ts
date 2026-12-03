import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use reverse time calculator? An example.',
  },
  { id: 'reverse-time-faq', label: 'FAQs' },
];

export const RT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an inverse second equal to?',
    answer:
      'One inverse second (1 s⁻¹) means one occurrence per second, which is 1 hertz (Hz). In this calculator, entering 1 in “Time per second” yields an interval of 1 second per event.',
  },
  {
    question: 'What is 90 inverse seconds to inverse minutes?',
    answer:
      '90 s⁻¹ means 90 events per second. Per minute that is 90 × 60 = 5,400 events per minute (5,400 min⁻¹). Conversely, 90 min⁻¹ equals 90/60 = 1.5 s⁻¹.',
  },
  {
    question: 'How do I calculate the monthly income from a yearly salary?',
    answer:
      'Divide the yearly salary by 12. That is a proportional time-amount conversion, not a reciprocal-frequency calculation. Reverse time here answers “how long between events?” given events per unit time.',
  },
  {
    question: 'Which is bigger: one over a second or one over a minute?',
    answer:
      '1 per second is a higher frequency than 1 per minute. 1 s⁻¹ = 60 min⁻¹, while 1 min⁻¹ = 1/60 s⁻¹. The interval for 1/s is 1 second; for 1/min it is 1 minute.',
  },
  {
    question: 'What is the inverse of time?',
    answer:
      'In this tool, inverse time means frequency: how often something happens. The reverse-time result is the reciprocal interval T = 1/f between occurrences. It is not “running a clock backwards.”',
  },
  {
    question: 'What do the seven fields mean?',
    answer:
      'Each field is events per that unit (per year, month, week, day, hour, minute, or second). Fields are independent—you can fill one or several.',
  },
  {
    question: 'Why is zero rejected?',
    answer:
      'A frequency of zero would imply an infinite wait between events. Enter a positive rate instead.',
  },
  {
    question: 'How are months and years converted?',
    answer:
      'Cross-unit equivalents use average Gregorian lengths: year ≈ 365.2425 days; month = year/12 ≈ 30.436875 days (same convention as Omega’s Minute Calculator).',
  },
  {
    question: 'Example: 2 events per second?',
    answer: 'Interval = 1/2 = 0.5 seconds per event.',
  },
  {
    question: 'Example: 5 events per minute?',
    answer: 'Interval = 1/5 = 0.2 minutes per event (12 seconds).',
  },
  {
    question: 'Example: 12 events per hour?',
    answer: 'Interval = 1/12 ≈ 0.083333 hours per event (5 minutes).',
  },
  {
    question: 'Example: 1 event per day?',
    answer: 'Interval = 1 day per event.',
  },
  {
    question: 'Website visits example?',
    answer:
      '45,000 visits per week → interval = 1/45000 weeks per visit ≈ 1.344 seconds between visits on average (via second equivalents).',
  },
  {
    question: 'Can I use decimals?',
    answer: 'Yes—positive decimals are supported in every field.',
  },
  {
    question: 'Negative values?',
    answer: 'Not allowed. Frequency must be positive.',
  },
  {
    question: 'Do fields sync with each other?',
    answer:
      'No. Each filled field computes its own interval so you can compare several rates side by side.',
  },
  {
    question: 'What is Hz here?',
    answer:
      'Events per second derived from your rate. Useful for comparing different unit inputs on one scale.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Hours Calculator, Hours and Minutes Calculator, Minute Calculator, Day Counter, and other time tools when available.',
  },
  {
    question: 'Share Result?',
    answer:
      'Shares filled rates, computed intervals, the model note, and the page URL.',
  },
  {
    question: 'Reload vs Clear?',
    answer:
      'Both restore empty fields here; Reload resets to the default empty calculator state without leaving the page.',
  },
  {
    question: 'Floating-point precision?',
    answer:
      'Math uses IEEE floats; display uses trimmed precision. Extremely large or small rates may show scientific notation.',
  },
  {
    question: 'Infinity / NaN?',
    answer:
      'Invalid or non-finite inputs are rejected with field messages instead of showing Infinity or NaN.',
  },
  {
    question: 'Is this a countdown timer?',
    answer: 'No—it converts frequency ↔ interval, it does not count down a clock.',
  },
  {
    question: 'Payroll or salary tools?',
    answer:
      'Salary ÷ 12 is explained in the FAQ for contrast only. Use dedicated finance tools for pay calculations.',
  },
  {
    question: 'Week length?',
    answer: '1 week = 7 × 86,400 = 604,800 seconds.',
  },
  {
    question: 'Day length?',
    answer: '1 day = 86,400 seconds (SI day).',
  },
  {
    question: 'Keyboard entry?',
    answer: 'All seven fields are labeled text inputs with decimal input mode.',
  },
  {
    question: 'Educational disclaimer?',
    answer:
      'For learning reciprocal rates—not instrumentation-grade metrology.',
  },
  {
    question: 'Other unit equivalents panel?',
    answer:
      'Expand “Other unit equivalents” on a result card to see the same interval expressed in every other unit.',
  },
  {
    question: 'Multiple results primary label?',
    answer:
      'If several fields are filled, the header shows how many intervals were computed; each card still lists its own T = 1/f.',
  },
  {
    question: 'Empty form?',
    answer: 'No errors—prompt text asks you to enter a positive frequency.',
  },
  {
    question: 'Embed support?',
    answer:
      'When embed is enabled on the catalog row, the same calculator can load in an iframe.',
  },
];
