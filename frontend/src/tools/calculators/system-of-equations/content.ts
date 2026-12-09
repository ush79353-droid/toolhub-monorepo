import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'soe-what', label: 'What is a system of equations?' },
  { id: 'soe-types', label: 'Types of systems' },
  { id: 'soe-methods', label: 'How to solve' },
  { id: 'soe-use', label: 'How to use this calculator' },
  { id: 'soe-examples', label: 'Examples' },
  { id: 'soe-faq', label: 'FAQs' },
];

export const SOE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a system of equations?',
    answer:
      'A collection of two or more equations that share the same unknown variables and must be satisfied together.',
  },
  {
    question: 'How do you solve a system of equations?',
    answer:
      'Common approaches are substitution, elimination, graphing, matrix methods, and Gaussian elimination.',
  },
  {
    question: 'What are the three types of solutions?',
    answer:
      'Unique solution, no solution (inconsistent), and infinitely many solutions (dependent).',
  },
  {
    question: 'What is the easiest way to solve two equations?',
    answer:
      'Use substitution when a coefficient is ±1; otherwise elimination or Cramer’s rule is often efficient.',
  },
  {
    question: 'Can a system of equations have no solution?',
    answer: 'Yes — inconsistent systems (for example parallel distinct lines).',
  },
  {
    question: 'Can a system of equations have infinitely many solutions?',
    answer:
      'Yes — dependent systems where the equations describe the same constraint set.',
  },
  {
    question: 'How do I know if two equations have one solution?',
    answer:
      'For two variables, the coefficient determinant D = a₁b₂ − a₂b₁ is nonzero.',
  },
  {
    question: 'What is the difference between substitution and elimination?',
    answer:
      'Substitution replaces a variable with an expression; elimination adds/subtracts scaled equations so a variable cancels.',
  },
  {
    question: 'Can I solve three equations with three unknowns?',
    answer:
      'Yes. This calculator supports 3×3 systems via Gaussian elimination and rank checks.',
  },
  {
    question: 'How do I verify the answer?',
    answer:
      'Substitute each calculated value into every original equation and confirm both sides match.',
  },
  {
    question: 'Can coefficients be negative or decimal?',
    answer: 'Yes. Integers, decimals, negatives, zeros, and simple fractions are supported.',
  },
  {
    question: 'What is Gaussian elimination?',
    answer:
      'A sequence of row operations that turns the augmented matrix into echelon form, then back-substitution finds the unknowns.',
  },
];
