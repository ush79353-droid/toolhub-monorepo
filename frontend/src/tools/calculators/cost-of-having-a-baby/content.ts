import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BABY_COST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'expenses-birth-adulthood',
    label: "The baby's expenses from birth till adulthood",
  },
  {
    id: 'essentials-cost',
    label: 'How much does it cost to have a baby — the essentials?',
  },
  {
    id: 'keeping-expenses-low',
    label: 'Keeping the expenses low',
  },
  {
    id: 'how-calculator-works',
    label: 'How does the cost of having a baby calculator work?',
  },
];

export const BABY_COST_FAQS: readonly FAQItem[] = [
  {
    question: 'Does choosing twins or triplets multiply the totals?',
    answer:
      'No. Child count is planning context only. Enter each item’s actual cost yourself—for example two car seats for twins—so the grand total matches what you expect to buy.',
  },
  {
    question: 'Are recurring costs included automatically?',
    answer:
      'No. The calculator sums the one-time expense lines you enter (nursery, feeding gear, bath, transport, other). Diapers, formula, childcare, and later clothing are not auto-added.',
  },
  {
    question: 'Can I mix currencies on different expense lines?',
    answer:
      'Yes when exchange rates are available. Each line converts into your display currency before category subtotals and the grand total are calculated.',
  },
  {
    question: 'Is the result a lifetime cost of raising a child?',
    answer:
      'No. It reflects the amounts you typed. Lifetime and regional averages vary widely and are outside this tool’s scope.',
  },
];
