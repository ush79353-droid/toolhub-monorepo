import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rop-what', label: 'What is the reorder point?' },
  { id: 'rop-how-use', label: 'How to use the reorder point calculator?' },
  {
    id: 'rop-how-calc',
    label: 'How to calculate the reorder point for inventory?',
  },
  { id: 'rop-faq', label: 'FAQs' },
];

export const ROP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a reorder point?',
    answer:
      'The inventory level at which you should place a replenishment order so stock lasts through supplier lead time (plus safety coverage).',
  },
  {
    question: 'How do I calculate a reorder point?',
    answer:
      'Standard: ROP = safety stock units + (daily demand × lead time days). This calculator’s day model: (basic + safety + lead) days × daily unit sales, then ceil to whole items.',
  },
  {
    question: 'What is the difference between safety stock and basic stock?',
    answer:
      'Basic stock is normal coverage for expected demand. Safety stock is an extra buffer for uncertainty in demand or supply.',
  },
  {
    question: 'How does lead time affect the reorder point?',
    answer:
      'Longer supplier lead times increase lead-time demand, so you must reorder sooner (at a higher on-hand threshold) if sales stay the same.',
  },
  {
    question: 'Can I calculate the reorder point for multiple products?',
    answer:
      'Yes—run the calculator separately for each SKU with its own sales rate, coverage days, and lead time.',
  },
  {
    question: 'What happens if daily sales change?',
    answer:
      'Recalculate with the updated average daily sales. A higher sales rate raises the reorder point for the same coverage days.',
  },
];
