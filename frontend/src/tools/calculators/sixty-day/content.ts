import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SIXTY_DAY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-it-works', label: '60 day calculator' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate 60 days from any date',
  },
  {
    id: 'similar-tools',
    label: 'Additional day counting calculators designed for similar tasks',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const SIXTY_DAY_FAQS: readonly FAQItem[] = [
  {
    question: 'What does 60 business days from a date mean?',
    answer:
      'Business days usually mean weekdays (Monday–Friday), sometimes excluding public holidays. This 60 Day Calculator counts calendar days only—it is not a business-day calculator. For weekday-only spans, use Day Counter with working-day settings.',
  },
  {
    question: 'Can I manually calculate 60 days from a given date?',
    answer:
      'Yes: start from your From date, count remaining days in that month, continue through following months, and account for February in leap years. Manual counting is error-prone—verify with this calculator.',
  },
  {
    question:
      'My pet otter had babies on Christmas, what\'s her conception date?',
    answer:
      'Gestation periods differ by species, and an assumed 60-day interval cannot establish an animal’s actual conception date. Do not treat a calendar offset as veterinary advice—ask a qualified veterinarian.',
  },
  {
    question: 'What date is 60 days from today?',
    answer:
      'Enter today’s date in From with 60 days exclusive. The To field shows the resulting calendar date. Month lengths and leap years affect the answer.',
  },
  {
    question: 'What date was 60 days ago?',
    answer:
      'Enter today’s date in To to run reverse mode. From becomes the date 60 exclusive calendar days earlier.',
  },
  {
    question: 'How do I calculate 60 days before a date?',
    answer:
      'Set To to that date, keep 60 days, and leave From empty (or clear it). Reverse mode subtracts the duration with the same include-end rule.',
  },
  {
    question: 'How many weeks are in 60 days?',
    answer: '60 ÷ 7 = 8 weeks and 4 days (8 complete weeks with 4 days remaining).',
  },
  {
    question: 'How many months are in 60 days?',
    answer:
      'About two average months, but calendar months vary (28–31 days). Prefer calendar-day arithmetic over assuming a fixed month length.',
  },
  {
    question: 'Does February affect 60-day calculations?',
    answer:
      'Yes. Spans that cross February include 28 or 29 days depending on the year. UTC civil-date arithmetic handles this automatically.',
  },
  {
    question: 'Does a leap year change the result?',
    answer:
      'When February 29 falls inside the span, that day is counted. Example: exclusive 60 days after February 1, 2024 (leap) lands on April 1, 2024.',
  },
  {
    question:
      'What is the difference between 60 calendar days and 60 business days?',
    answer:
      'Calendar days count every day including weekends. Business days typically skip weekends (and sometimes holidays). This tool only reports calendar days.',
  },
  {
    question: 'Can I calculate 60 days in reverse?',
    answer:
      'Yes. Enter a To date to solve for From, or use the reverse example control when available.',
  },
  {
    question: 'Does include end date change the result?',
    answer:
      'Yes. Unchecked: elapsed days = To − From (July 1 to July 2 = 1 day). Checked: both endpoints count (+1). Forward exclusive adds 60 days; inclusive adds 59 so the inclusive span length is 60.',
  },
];
