import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DTC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'decimal-time-conversion', label: 'Decimal time conversion' },
  {
    id: 'using-this-converter',
    label: 'Using this decimal time converter',
  },
  { id: 'similar-calculators', label: 'Similar calculators' },
  { id: 'decimal-time-faq', label: 'FAQs' },
];

export const DTC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert 2 hours 20 minutes into decimal form?',
    answer:
      'Divide 20 by 60 → 0.333…, then add to 2 → 2.333 hours (rounded to three decimals). Total seconds = 8400; decimal minutes = 140.',
  },
  {
    question: 'How do I convert 7 minutes 25 seconds into decimal form?',
    answer:
      '25/60 = 0.4166… minutes → 7.4166… minutes ≈ 7.417 min. Divide by 60 for hours: ≈ 0.124 hours. Total seconds = 445.',
  },
  {
    question: 'What is decimal time?',
    answer:
      'Here it means expressing ordinary clock durations as decimal numbers of hours, minutes, or seconds (for spreadsheets and rates)—not the historical French ten-hour day.',
  },
  {
    question: 'How many decimal hours are in 30 minutes?',
    answer: '0.5 hours (30 ÷ 60).',
  },
  {
    question: 'How many decimal hours are in 45 minutes?',
    answer: '0.75 hours (45 ÷ 60).',
  },
  {
    question: 'How do I convert minutes into decimal hours?',
    answer: 'Divide minutes by 60. Example: 40 minutes ÷ 60 = 0.667 hours (3 d.p.).',
  },
  {
    question: 'How do I convert seconds into decimal hours?',
    answer: 'Divide seconds by 3600. Example: 1800 seconds ÷ 3600 = 0.5 hours.',
  },
  {
    question: 'Why is decimal time useful for payroll?',
    answer:
      'Payroll and timesheets often store hours as decimals so rates multiply cleanly. This tool only converts units; it does not compute pay.',
  },
  {
    question: 'Is decimal time the same as military time?',
    answer:
      'No. Military time is a 24-hour clock notation (e.g. 1540). Decimal time here is a unit conversion of duration.',
  },
  {
    question: 'Can I convert decimal hours back into clock time?',
    answer:
      'Yes: multiply the fractional hour by 60 for minutes, then the fractional minute by 60 for seconds. Related tools such as Time to Decimal Calculator work the same identities.',
  },
  {
    question: 'Is this Decimal Time Converter free?',
    answer:
      'Yes. It runs in the browser on Omega Calculators with no account required.',
  },
];
