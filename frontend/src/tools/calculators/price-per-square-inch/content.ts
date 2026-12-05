import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PSI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is price per square inch?' },
  { id: 'how-to-calc', label: 'How to calculate cost per square inch' },
  { id: 'similar', label: 'Here are some similar calculators' },
  { id: 'psi-faq', label: 'Frequently Asked Questions' },
];

export const PSI_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the price per square inch for my flat?',
    answer:
      "Determine the flat's total area in square inches, get the total price, then divide: Price per square inch = Total price ÷ Total area.",
  },
  {
    question:
      'What is the cost per square inch if the 129,600 square-inch flat is $800,000?',
    answer:
      '800,000 ÷ 129,600 ≈ 6.1728395. The cost is approximately $6.17 per square inch.',
  },
  {
    question:
      'Why is price per square inch calculation important when considering flats?',
    answer:
      'Unit pricing helps compare properties of different sizes and prices by providing a standardized cost measure per area.',
  },
  {
    question: 'Can price per square inch vary significantly in different areas?',
    answer:
      'Yes. Prices can vary based on location, demand, property characteristics, and market conditions.',
  },
];
