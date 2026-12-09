import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FTP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ftp-method', label: 'Fraction to percentage method' },
  { id: 'ftp-formula', label: 'Fraction to percentage formula' },
  { id: 'ftp-examples', label: 'Examples' },
  { id: 'ftp-reverse', label: 'Percentage to fraction' },
  { id: 'ftp-related', label: 'Why fractions and percentages are related' },
  { id: 'ftp-faq', label: 'FAQs' },
];

export const FTP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I turn a fraction into a percentage?',
    answer:
      'Divide the numerator by the denominator, multiply by 100, and add the % sign. Example: 3 ÷ 4 × 100 = 75%.',
  },
  {
    question: 'What is 3/4 as a percentage?',
    answer: '3/4 = 0.75 × 100 = 75%.',
  },
  {
    question: 'What is 1/2 as a percentage?',
    answer: '1/2 = 0.5 × 100 = 50%.',
  },
  {
    question: 'How do I convert a percentage into a fraction?',
    answer:
      'Write the percent over 100, then simplify with the GCD. Example: 75% = 75/100 = 3/4.',
  },
  {
    question: 'How much is 20% in fractions?',
    answer: '20% = 20/100 = 1/5.',
  },
  {
    question: 'How much is 3/4 in percentage?',
    answer: '3/4 equals 75%.',
  },
  {
    question: 'Can a fraction have a percentage greater than 100%?',
    answer:
      'Yes. Improper fractions exceed one whole — for example 5/4 = 125%.',
  },
  {
    question: 'How do I simplify a fraction?',
    answer:
      'Divide numerator and denominator by their greatest common divisor (GCD).',
  },
  {
    question: 'Can fractions produce repeating percentage values?',
    answer:
      'Yes. 1/3 = 0.333… → about 33.333…%. Use the precision setting to round the display.',
  },
  {
    question: 'How do I convert fractions to percentages without a calculator?',
    answer:
      'Divide N by D, multiply by 100, and round if needed. Or scale the fraction to a denominator of 100 when possible.',
  },
];
