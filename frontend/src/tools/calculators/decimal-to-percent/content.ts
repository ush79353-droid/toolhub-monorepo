import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DTP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dtp-decimals', label: 'What are decimals?' },
  { id: 'dtp-percents', label: 'What are percentages?' },
  { id: 'dtp-how', label: 'How to convert decimal to percent' },
  { id: 'dtp-examples', label: 'Examples' },
  { id: 'dtp-use', label: 'How to use this converter' },
  { id: 'dtp-reverse', label: 'Percent to decimal' },
  { id: 'dtp-table', label: 'Comparison table' },
  { id: 'dtp-faq', label: 'FAQs' },
];

export const DTP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you convert a decimal into a percentage?',
    answer:
      'Multiply the decimal by 100 and add the % sign. Example: 0.45 × 100 = 45%.',
  },
  {
    question: 'What is 0.5 as a percentage?',
    answer: '0.5 × 100 = 50%.',
  },
  {
    question: 'What is 0.25 as a percentage?',
    answer: '0.25 × 100 = 25%.',
  },
  {
    question: 'What is 0.75 as a percentage?',
    answer: '0.75 × 100 = 75%.',
  },
  {
    question: 'What is 0.125 as a percentage?',
    answer: '0.125 × 100 = 12.5%.',
  },
  {
    question: 'How do you convert a decimal to a percentage without a calculator?',
    answer:
      'Move the decimal point two places to the right and add %. Example: 0.37 → 37%.',
  },
  {
    question: 'Can a decimal produce a percentage greater than 100%?',
    answer:
      'Yes. Values greater than 1 exceed 100% — for example 1.5 × 100 = 150%.',
  },
  {
    question: 'How do you convert a percentage back into a decimal?',
    answer: 'Divide the percentage by 100. Example: 75 ÷ 100 = 0.75.',
  },
  {
    question: 'What is 0.01 as a percentage?',
    answer: '0.01 × 100 = 1%.',
  },
  {
    question: 'What is the difference between a decimal and a percentage?',
    answer:
      'A decimal is a numeric proportion of one whole. A percentage expresses that same proportion per hundred.',
  },
];
