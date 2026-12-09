import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FOIL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'foil-what', label: 'What is the FOIL method?' },
  { id: 'foil-how', label: 'How to do FOIL' },
  { id: 'foil-use', label: 'Using this calculator' },
  { id: 'foil-examples', label: 'FOIL examples' },
  { id: 'foil-reverse', label: 'Reverse FOIL' },
  { id: 'foil-faq', label: 'FAQs' },
];

export const FOIL_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the FOIL method in algebra?',
    answer:
      'FOIL multiplies two binomials by First, Outer, Inner, and Last products, then combines like terms.',
  },
  {
    question: 'How do I use the FOIL method?',
    answer:
      'Multiply the four pairs of terms, write all products, then combine terms with the same variables and exponents.',
  },
  {
    question: 'What is the formula for FOIL?',
    answer: '(a + b)(c + d) = ac + ad + bc + bd. For linear binomials: (ax+b)(cx+d) = acx² + (ad+bc)x + bd.',
  },
  {
    question: 'Does FOIL work with negative numbers?',
    answer:
      'Yes. Signs follow ordinary multiplication: a negative times a positive is negative, two negatives make a positive.',
  },
  {
    question: 'Can you use FOIL with different variables?',
    answer:
      'Yes for two binomials such as (x+2y)(3x−y). Use General mode for multi-variable binomials.',
  },
  {
    question: 'What is Reverse FOIL?',
    answer:
      'Recovering binomial factors from an expanded quadratic — the same idea as factoring trinomials / the AC method.',
  },
  {
    question: 'Is FOIL the same as the distributive property?',
    answer:
      'FOIL is a mnemonic for distributing each term of the first binomial across the second when both factors are binomials.',
  },
  {
    question: 'How do I combine like terms after FOIL?',
    answer:
      'Add coefficients of terms that share the same variable factors and exponents (for example 8x + 3x → 11x).',
  },
  {
    question: 'Can FOIL be used for multiplying more than two binomials?',
    answer:
      'FOIL applies to exactly two binomials. Multiply the result by additional factors with further distribution.',
  },
  {
    question: 'How can I check my FOIL answer?',
    answer:
      'Expand again or substitute a number for x in both the product and the simplified polynomial.',
  },
];
