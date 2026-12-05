import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'calculating', label: 'Calculating price per acre of land' },
  { id: 'example', label: 'Example cost per acre calculation' },
  { id: 'how-to', label: 'How to use this price per acre calculator' },
  { id: 'similar', label: 'Similar tools' },
  { id: 'ppa-faq', label: 'Frequently Asked Questions' },
];

export const PPA_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate price per acre?',
    answer:
      'Express the land area in acres, take the total purchase cost, and divide: PPA = Total land cost ÷ Total land area in acres. Convert sq ft, sq m, hectares, or sq yd to acres first when needed.',
  },
  {
    question: 'What is the cost of 79 acres if one acre costs $11,500?',
    answer: '79 × 11,500 = $908,500. The total cost of 79 acres is $908,500.',
  },
  {
    question: 'How many square feet are in one acre?',
    answer: '1 acre = 43,560 square feet (international acre).',
  },
  {
    question: 'How do I convert square feet into acres?',
    answer: 'Divide square footage by 43,560. Example: 87,120 ft² ÷ 43,560 = 2 acres.',
  },
  {
    question: 'How do I compare two land prices?',
    answer:
      'Calculate each property’s price per acre (after converting areas to acres) and compare those unit prices—not the total purchase prices alone.',
  },
  {
    question: 'Is a lower price per acre always better?',
    answer:
      'Not necessarily. Location, access, zoning, utilities, soil, and other characteristics also affect value. This calculator only compares the numbers you enter.',
  },
  {
    question: 'Can I calculate price per acre using hectares?',
    answer:
      'Yes. 1 hectare ≈ 2.4710538147 acres. Select hectares as the area unit; the calculator converts before computing price per acre.',
  },
  {
    question: 'Can I compare land options with different area units?',
    answer:
      'Yes. Both options are converted to acres before comparison. Both options must still use the same currency (denomination-only; no FX).',
  },
];
