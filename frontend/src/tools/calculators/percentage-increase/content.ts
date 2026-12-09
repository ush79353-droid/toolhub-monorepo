import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pi-how', label: 'How to calculate percent increase' },
  { id: 'pi-formula', label: 'Percent increase formula' },
  { id: 'pi-decrease', label: 'Calculating percent decrease' },
  { id: 'pi-apps', label: 'Real-life applications' },
  { id: 'pi-related', label: 'Related topics' },
  { id: 'pi-table', label: 'Examples table' },
  { id: 'pi-faq', label: 'FAQs' },
];

export const PI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is percentage increase?',
    answer:
      'Relative growth of a value compared with its original amount: (final − initial) / initial × 100.',
  },
  {
    question: 'How do I calculate percentage increase over time?',
    answer:
      'Use the starting value as initial and the later value as final, then apply the standard increase formula.',
  },
  {
    question: 'How do I add a percentage increase to a number?',
    answer: 'Final = initial × (1 + r/100). Example: 100 × 1.25 = 125 for a 25% increase.',
  },
  {
    question: 'How do I add 10% to a number?',
    answer: 'Multiply the original number by 1.10.',
  },
  {
    question: 'How do I add two percentages?',
    answer:
      'Adding percentage points is not the same as successive increases. 10% then 10% on 100 → 121 (21% total), not 20%.',
  },
  {
    question: 'How do I calculate a 10% increase?',
    answer:
      'Either compute (final − initial) / initial × 100, or multiply the original by 1.10 to get the new value.',
  },
  {
    question: 'What is a 50% increase?',
    answer: 'The new value becomes 150% of the original (1.5×).',
  },
  {
    question: 'How do I calculate percentage increase in Excel?',
    answer: 'Use =(B2-A2)/A2 and format the cell as a percentage.',
  },
  {
    question: 'How do I add 20% to a number?',
    answer: 'Multiply the original value by 1.20.',
  },
  {
    question: 'Can percentage increase be negative?',
    answer:
      'A negative percentage change indicates a decrease, not an increase.',
  },
  {
    question: 'What happens if the initial value is zero?',
    answer:
      'Conventional percentage increase is undefined because the formula divides by the initial value.',
  },
];
