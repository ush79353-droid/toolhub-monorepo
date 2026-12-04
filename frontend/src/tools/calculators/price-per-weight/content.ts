import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'formula', label: 'Price per weight formula' },
  { id: 'how-it-works', label: 'How price per weight calculator works' },
  { id: 'similar', label: 'Other similar tools' },
  { id: 'ppw-faq', label: 'Frequently Asked Questions' },
];

export const PPW_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the price per gram of an item?',
    answer:
      'Find the total cost, convert the weight to grams if needed, then divide: Price per gram = Total cost ÷ Weight in grams.',
  },
  {
    question: "What's the per-gram price of 3g of gold at $250?",
    answer:
      '250 ÷ 3 ≈ 83.333. The approximate price is $83.33 per gram. This is a mathematical unit-price calculation, not a live gold market quote.',
  },
];
