import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPU_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'calculating', label: 'Calculating cost per unit' },
  { id: 'how-to-use', label: 'How to use this price per unit calculator' },
  { id: 'similar', label: 'Similar tools' },
  { id: 'ppu-faq', label: 'Frequently Asked Questions' },
];

export const PPU_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate price per item?',
    answer:
      'Find the total cost, determine the total number of items, then divide: Price per item = Total cost ÷ Number of items.',
  },
  {
    question: 'How much does 5 gallons of gasoline cost at $3.25 per gallon?',
    answer:
      '5 × 3.25 = 16.25. Five gallons cost $16.25. The unit price remains $3.25 per gallon.',
  },
];
