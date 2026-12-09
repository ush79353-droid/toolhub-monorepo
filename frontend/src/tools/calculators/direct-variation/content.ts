import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dv-what', label: 'Direct variation of two variables' },
  { id: 'dv-examples', label: 'Examples of direct variation' },
  { id: 'dv-k', label: 'How do you find the constant?' },
  { id: 'dv-use', label: 'Using this calculator' },
  { id: 'dv-faq', label: 'FAQs' },
];

export const DV_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you recognize direct variation?',
    answer:
      'Two variables directly vary when their ratio is constant: y/x = k for nonzero x.',
  },
  {
    question: 'What is y = 12x at x = 8?',
    answer: 'y = 12 × 8 = 96.',
  },
  {
    question: 'What is the formula for direct variation?',
    answer: 'y = kx, with k the constant of proportionality (slope).',
  },
  {
    question: 'How do you find the constant of variation?',
    answer: 'k = y/x for a corresponding pair with x ≠ 0.',
  },
  {
    question: 'Can direct variation be negative?',
    answer:
      'Yes. A negative k gives a line through the origin with negative slope.',
  },
  {
    question: 'Does a direct variation graph always pass through the origin?',
    answer: 'Yes — when x = 0, y = kx = 0.',
  },
  {
    question: 'What happens when the proportionality constant is zero?',
    answer: 'Then y = 0 for every x; the graph is the horizontal line y = 0.',
  },
  {
    question: 'What is the difference between direct and inverse variation?',
    answer:
      'Direct: y = kx. Inverse: y = k/x (product xy stays constant when k is fixed).',
  },
  {
    question:
      'What is the relationship between the mass of objects and gravitational force?',
    answer:
      'With fixed separation, gravitational force is proportional to the product of the two masses (Newton’s law of gravitation).',
  },
];
