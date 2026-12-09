import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sm-systems', label: 'Systems of linear equations' },
  { id: 'sm-what', label: 'What is the substitution method?' },
  { id: 'sm-use', label: 'How to use this calculator' },
  { id: 'sm-steps', label: 'Substitution steps' },
  { id: 'sm-examples', label: 'Examples' },
  { id: 'sm-types', label: 'Types of solutions' },
  { id: 'sm-faq', label: 'FAQs' },
];

export const SM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the substitution method?',
    answer:
      'Isolate one variable in one equation, replace that expression in the other equation, solve, then back-substitute.',
  },
  {
    question: 'How do you solve two equations using substitution?',
    answer:
      'Choose an easy variable to isolate, substitute, simplify to one unknown, solve, then find the other variable and verify both originals.',
  },
  {
    question: 'When should I use the substitution method?',
    answer:
      'When one variable already has a coefficient of ±1 or is otherwise easy to isolate. Elimination may be simpler when coefficients match.',
  },
  {
    question: 'Can the substitution method produce fractions?',
    answer: 'Yes. Solutions may be integers, fractions, or decimals.',
  },
  {
    question: 'What happens if the equations have no solution?',
    answer:
      'They are inconsistent (parallel distinct lines). After substitution you get a false statement such as 0 = 5.',
  },
  {
    question: 'What happens if the equations have infinitely many solutions?',
    answer:
      'They are dependent (the same line). Substitution yields an identity such as 0 = 0.',
  },
  {
    question: 'How do I check my substitution-method answer?',
    answer:
      'Substitute both calculated values into both original equations and confirm both sides match.',
  },
  {
    question: 'Can I use negative coefficients?',
    answer: 'Yes. Negative and zero coefficients are supported.',
  },
  {
    question: 'What is the difference between substitution and elimination?',
    answer:
      'Substitution replaces a variable with an expression. Elimination adds/subtracts multiples so a variable cancels.',
  },
  {
    question: 'Can the substitution method solve three variables?',
    answer:
      'Yes in principle by repeated substitution, but this calculator focuses on two-variable linear systems.',
  },
];
