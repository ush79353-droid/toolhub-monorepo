import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ASP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'asp-intro', label: 'Introduction' },
  { id: 'asp-terms', label: 'Polynomials, monomials, binomials' },
  { id: 'asp-add', label: 'How to add polynomials?' },
  { id: 'asp-sub', label: 'How to subtract polynomials?' },
  { id: 'asp-example', label: 'Example: using this calculator' },
  { id: 'asp-faq', label: 'FAQs' },
];

export const ASP_FAQS: readonly FAQItem[] = [
  {
    question: 'What are like terms?',
    answer:
      'Like terms have the same variable raised to the same power (for example 3x² and −5x²). Only like terms can be combined when adding or subtracting polynomials.',
  },
  {
    question: 'Can I add polynomials of different degrees?',
    answer:
      'Yes. Missing higher-degree coefficients are treated as zero, then matching powers are combined.',
  },
  {
    question: 'What is the result when two opposite polynomials are added?',
    answer:
      'You get the zero polynomial, written as 0. All coefficients cancel.',
  },
  {
    question: 'How do I subtract a polynomial?',
    answer:
      'Subtract each coefficient of Q from the matching coefficient of P, or add the opposite of Q (change every sign in Q) and then combine like terms.',
  },
  {
    question: 'Does an empty coefficient count as zero?',
    answer:
      'Yes. Blank fields are treated as 0 so you can leave unused powers empty.',
  },
];
