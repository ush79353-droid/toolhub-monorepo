import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ASF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'asf-like', label: 'Like denominators' },
  { id: 'asf-unlike', label: 'Unlike denominators' },
  { id: 'asf-mixed', label: 'Mixed fractions' },
  { id: 'asf-how', label: 'How to use this calculator' },
  { id: 'asf-faq', label: 'FAQs' },
];

export const ASF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I simplify adding and subtracting fractions?',
    answer:
      'Find a common denominator (LCD), add or subtract numerators, then divide numerator and denominator by their GCD.',
  },
  {
    question: 'What is 5/6 minus 1/4 as a fraction?',
    answer:
      'LCD(6,4)=12 → 10/12 − 3/12 = 7/12.',
  },
  {
    question: 'Can you add fractions with different denominators?',
    answer:
      'Yes. Convert both fractions to the LCD, then add the numerators.',
  },
  {
    question: 'Can you subtract mixed numbers?',
    answer:
      'Yes. Convert to improper fractions, use a common denominator, subtract, simplify, and convert back to mixed form if needed.',
  },
  {
    question: 'What happens when fractions have the same denominator?',
    answer:
      'Keep the denominator and add or subtract the numerators, then simplify.',
  },
  {
    question: 'Can the result of adding fractions be an improper fraction?',
    answer:
      'Yes. An improper fraction can be rewritten as a mixed number.',
  },
  {
    question: "Why can't a fraction have a zero denominator?",
    answer: 'Division by zero is undefined, so the denominator cannot be zero.',
  },
];
