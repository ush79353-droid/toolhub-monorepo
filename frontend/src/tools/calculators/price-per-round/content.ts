import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cost-per-round', label: 'Cost per round calculation' },
  { id: 'how-to-use', label: 'How to use the price per round calculator' },
  { id: 'similar', label: 'Other similar tools' },
  { id: 'ppr-faq', label: 'Frequently Asked Questions' },
];

export const PPR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the price per round?',
    answer:
      'Determine the total cost of all rounds, then divide by the number of rounds: Price per round = Total cost ÷ Number of rounds.',
  },
  {
    question: 'What is the per-round cost of five rounds priced at $30?',
    answer: '30 ÷ 5 = 6. The cost per round is $6.',
  },
  {
    question: 'What does price per round mean?',
    answer:
      'It is the cost associated with one round of a product or purchase—useful when packages contain different round counts.',
  },
  {
    question: 'Why calculate price per round?',
    answer:
      'Unit pricing helps you compare cost efficiency across different quantities and purchase prices.',
  },
  {
    question: 'Can I compare two different quantities?',
    answer:
      'Yes. Fill in Option A and Option B; the calculator compares normalized cost per round, not total purchase prices.',
  },
  {
    question: 'Can I calculate price per round for bulk purchases?',
    answer:
      'Yes. Enter the total number of rounds and the total purchase cost for each option.',
  },
  {
    question: 'What happens if both options have the same price per round?',
    answer:
      'The comparison card reports that both options have the same price per round.',
  },
  {
    question: 'Can I use different currencies?',
    answer:
      'Both options must use the same currency. Currency is denomination-only (no FX conversion).',
  },
  {
    question: 'Can I enter decimal values?',
    answer:
      'Yes. Positive decimal round counts and costs are accepted when fractional rounds make sense for your use case.',
  },
];
