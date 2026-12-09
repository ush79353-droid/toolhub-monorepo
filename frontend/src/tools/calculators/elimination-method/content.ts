import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'em-systems', label: 'Systems of linear equations' },
  { id: 'em-what', label: 'What is elimination?' },
  { id: 'em-steps', label: 'Elimination steps' },
  { id: 'em-use', label: 'Using this calculator' },
  { id: 'em-solve', label: 'How to solve' },
  { id: 'em-special', label: 'Special situations' },
  { id: 'em-examples', label: 'Examples' },
  { id: 'em-faq', label: 'FAQs' },
];

export const EM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the elimination method?',
    answer:
      'A way to solve simultaneous linear equations by making one variable’s coefficients opposite (or equal), then adding or subtracting so that variable cancels.',
  },
  {
    question: 'When should I eliminate x vs y?',
    answer:
      'Choose the variable whose coefficients are already equal or opposite, or that needs the smallest multipliers. Automatic mode picks a convenient target for you.',
  },
  {
    question: 'What does a unique solution mean?',
    answer:
      'The determinant Δ = a₁b₂ − a₂b₁ is nonzero, so the two lines intersect at exactly one point (x, y).',
  },
  {
    question: 'When are there infinitely many solutions?',
    answer:
      'When Δ = 0 and the equations are proportional including constants — both describe the same line.',
  },
  {
    question: 'When is there no solution?',
    answer:
      'When Δ = 0 but the constants disagree — parallel distinct lines with no intersection.',
  },
  {
    question: 'Can coefficients be zero or decimal?',
    answer:
      'Yes. Zero and decimal coefficients are allowed. The calculator still classifies unique, infinite, or no-solution cases.',
  },
];
