import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COST_PER_MINUTE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate', label: 'How to calculate cost per minute' },
  {
    id: 'how-it-works',
    label: 'How does the time cost calculator work?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const COST_PER_MINUTE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate call cost per minute?',
    answer:
      'Take the total cost of the call and divide by the total minutes: Cost per minute = Total cost ÷ Minutes.',
  },
  {
    question: "What's the cost per minute of a $30 service for 20 minutes?",
    answer:
      '30 ÷ 20 = 1.50, so $1.50 per minute.',
  },
  {
    question: 'What does cost per minute mean?',
    answer:
      'The average amount you pay for each minute of a timed service or activity.',
  },
  {
    question: 'How do I calculate cost per hour?',
    answer:
      'Divide total cost by duration in hours, or multiply cost per minute by 60. This calculator can show cost per hour when you select hr.',
  },
  {
    question: 'How do I convert hourly cost to per-minute cost?',
    answer:
      'Divide the hourly rate by 60. Example: PKR 60 / hr → PKR 1 / min.',
  },
  {
    question: 'How do I calculate cost per second?',
    answer:
      'Divide total cost by duration in seconds, or divide cost per minute by 60. Select sec in the unit menu to display that rate.',
  },
  {
    question: 'How do I calculate the cost of a service?',
    answer:
      'Enter the service duration and total price. The tool returns the rate per selected time unit so you can compare services.',
  },
  {
    question: 'Can I calculate cost per day?',
    answer:
      'Yes — choose day as the duration unit. One day equals 1,440 minutes.',
  },
  {
    question:
      'What is the difference between cost per minute and cost per hour?',
    answer:
      'Same cost expressed for different time units. Cost per hour = cost per minute × 60 (when rates are constant).',
  },
];
