import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dc-what', label: 'What is the duty cycle?' },
  {
    id: 'dc-how',
    label: 'How do I calculate the duty cycle from the pulse width?',
  },
  { id: 'dc-why', label: 'Why is duty cycle useful?' },
  { id: 'dc-examples', label: 'Examples of calculating the duty cycle' },
  { id: 'dc-faq', label: 'FAQs' },
];

export const DC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the duty cycle?',
    answer:
      'Duty cycle is the percentage of one complete signal period during which the signal remains active (ON). For a periodic pulse, D = (tON / T) × 100%.',
  },
  {
    question: 'How do I calculate the duty cycle from the pulse width?',
    answer:
      'Divide pulse width by period (same time units), then multiply by 100: D = (tON / T) × 100. Example: 2 ms / 8 ms → 25%.',
  },
  {
    question: 'What is the duty cycle of a pulse-width modulated signal?',
    answer:
      'PWM encodes a control value as the ON fraction of each switching period. Changing D changes the average energy delivered while the switching frequency stays fixed.',
  },
  {
    question: 'What does a 50% duty cycle mean?',
    answer:
      'The signal is ON for half the period and OFF for the other half. For an ideal 0–Vhigh PWM, the average voltage is Vhigh / 2.',
  },
  {
    question: 'What does a 30% duty cycle mean?',
    answer:
      'The signal is ON for 30% of each period (tON = 0.30 × T) and OFF for the remaining 70%.',
  },
  {
    question: 'Can duty cycle be greater than 100%?',
    answer:
      'For a conventional periodic pulse with ON time inside one period, D ranges from 0% to 100%. Values above 100% would imply tON > T, which is not a valid single-period description.',
  },
  {
    question: 'How is frequency related to duty cycle?',
    answer:
      'Frequency f = 1/T depends only on the period. Duty cycle describes the ON-time proportion within that period; you can change D without changing f, and vice versa.',
  },
  {
    question: 'What is the difference between pulse width and duty cycle?',
    answer:
      'Pulse width (tON) is a time. Duty cycle is a percentage relating that time to the period. Same pulse width at a longer period yields a lower duty cycle.',
  },
];
