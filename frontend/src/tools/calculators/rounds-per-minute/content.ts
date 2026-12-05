import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RPM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rpm-what', label: 'What is rounds per minute?' },
  {
    id: 'rpm-how',
    label: 'How to calculate rounds per minute — Rounds per minute calculation',
  },
  {
    id: 'rpm-implications',
    label: 'Understanding the practical implications of rounds per minute',
  },
  { id: 'rpm-faq', label: 'FAQs' },
];

export const RPM_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I calculate the rounds per minute?',
    answer:
      'Count the rounds, measure the elapsed time, convert that time to minutes, then divide: RPM = rounds ÷ time in minutes. If time is in seconds, use RPM = (rounds × 60) ÷ seconds. If time is in hours, use RPM = rounds ÷ (hours × 60).',
  },
  {
    question: 'What is the rounds per minute of the A-10 Warthog?',
    answer:
      'Public sources often cite a nominal GAU-8/A cyclic rate on the order of about 3,900 rounds per minute for the A-10’s cannon. That figure is a published specification under defined test conditions—not a guarantee of what any aircraft delivers in every situation, and not something this calculator is designed to “confirm” operationally.',
  },
  {
    question: 'What is the AK-47 rounds per minute?',
    answer:
      'Published references often list a nominal cyclic rate around 600 rounds per minute for classic AK-pattern rifles. Cyclic-rate numbers are laboratory/design figures; practical observed rates can differ with ammunition, condition, and how the rate is measured. Use this calculator only for average rate math from your own count and timer.',
  },
  {
    question: 'How does RPM relate to measurement accuracy?',
    answer:
      'Accuracy depends on correctly counting the quantity and measuring elapsed time. An average RPM also smooths over bursts and pauses—it does not describe how activity was distributed inside the interval.',
  },
];
