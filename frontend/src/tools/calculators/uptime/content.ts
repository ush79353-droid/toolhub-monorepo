import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'up-what', label: 'Uptime — what does it mean?' },
  { id: 'up-use', label: 'How to use the uptime calculator' },
  { id: 'up-how', label: 'How to calculate uptime and downtime' },
  { id: 'up-examples', label: 'Uptime calculations examples' },
  { id: 'up-faq', label: 'FAQs' },
];

export const UP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is uptime?',
    answer:
      'Uptime is the fraction of time a system is available and working. It is usually expressed as a percentage of a chosen period (day, week, month, or year).',
  },
  {
    question: 'What is downtime?',
    answer:
      'Downtime is the complementary unavailable time. Downtime% = 100 − Uptime%. At 99.9% uptime, downtime is 0.1% of the period.',
  },
  {
    question: 'How much downtime is 99.9% uptime?',
    answer:
      'About 86.4 seconds per day, 604.8 seconds per week (~10 minutes), 2,592 seconds per 30-day month (~43 minutes), and 31,536 seconds per 365-day year (~8 hours 46 minutes).',
  },
  {
    question: 'What is the difference between 99.9% and 99.99%?',
    answer:
      'Each extra “nine” cuts allowed downtime by roughly 10×. 99.9% allows ~8.76 hours/year; 99.99% allows ~52.6 minutes/year (365-day convention).',
  },
  {
    question: 'Why does this calculator use a 30-day month?',
    answer:
      'It matches common SLA worksheets that standardize on 30 × 86,400 seconds. Real calendar months vary from 28–31 days; leap years have 366 days.',
  },
  {
    question: 'Can uptime be 100%?',
    answer:
      'Yes as a planning target. This tool then shows zero downtime for every period. Real systems rarely achieve perfect availability forever.',
  },
];
