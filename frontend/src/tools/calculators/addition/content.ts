import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ADD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'add-definition', label: 'What is an addend?' },
  { id: 'add-not-simple', label: 'Add numbers – not so simple?' },
  { id: 'add-how', label: 'How does it add numbers?' },
  { id: 'add-practice', label: 'Addition calculator in practice' },
  { id: 'add-faq', label: 'FAQs' },
];

export const ADD_FAQS: readonly FAQItem[] = [
  {
    question: 'Why is plus the symbol for addition?',
    answer:
      'The “+” sign became the standard addition symbol in European mathematics from the late Middle Ages onward, replacing older verbal or abbreviated notations.',
  },
  {
    question: 'What is the result of the addition of 41,381 and 3,819?',
    answer: '41,381 + 3,819 = 45,200.',
  },
  {
    question: 'What is the difference between addition and difference?',
    answer:
      'Addition combines quantities into a sum (5 + 3 = 8). Subtraction finds a difference (5 − 3 = 2).',
  },
  {
    question: 'How do you sum more than two numbers quickly?',
    answer:
      'Align place values, add systematically (and carry when needed), or add pairwise. This calculator focuses on two addends at a time.',
  },
  {
    question: 'What is the identity property of addition?',
    answer: 'A + 0 = A. Adding zero leaves a number unchanged.',
  },
  {
    question: 'Can you add negative numbers?',
    answer:
      'Yes. Adding a negative is like subtracting its absolute value; two negatives make a more negative sum.',
  },
  {
    question: 'Can an addition result be a decimal?',
    answer: 'Yes. Example: 2.5 + 1.25 = 3.75.',
  },
];
