import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GQI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gqi-what', label: 'What are quadratic inequalities?' },
  { id: 'gqi-graph', label: 'Solve by graphing' },
  { id: 'gqi-use', label: 'How to use this calculator' },
  { id: 'gqi-examples', label: 'Examples' },
  { id: 'gqi-read', label: 'Graphical interpretation' },
  { id: 'gqi-faq', label: 'FAQs' },
];

export const GQI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a quadratic inequality?',
    answer:
      'A comparison of ax² + bx + c with 0 using <, >, ≤, or ≥. Solutions are intervals of real x.',
  },
  {
    question: 'How do you graph quadratic inequalities?',
    answer:
      'Plot the parabola, mark roots, then shade where the curve is above or below the x-axis as the operator requires.',
  },
  {
    question: 'How do I know if a parabola opens upward or downward?',
    answer: 'a > 0 opens up; a < 0 opens down.',
  },
  {
    question: 'How do you find the roots of a quadratic inequality?',
    answer:
      'Solve ax² + bx + c = 0 with the quadratic formula (or factoring). Roots are the boundary points.',
  },
  {
    question: 'What happens when the discriminant is negative?',
    answer:
      'No real roots. The parabola never crosses the x-axis, so the solution is all reals or empty depending on the sign of a and the operator.',
  },
  {
    question: 'When should I use open or closed endpoints?',
    answer: 'Open for < or >; closed for ≤ or ≥ when a root is included.',
  },
  {
    question: 'How do you solve quadratic inequalities without graphing?',
    answer:
      'Factor or use the quadratic formula, build a sign chart on the critical points, then pick intervals that match the inequality.',
  },
  {
    question: 'Can a quadratic inequality have no solution?',
    answer:
      'Yes — for example x² + 4 < 0 has an empty real solution set.',
  },
  {
    question: 'Can a quadratic inequality have all real numbers as its solution?',
    answer:
      'Yes — for example x² + 4 > 0, or (x − 2)² ≥ 0.',
  },
  {
    question:
      'What is the difference between quadratic equations and quadratic inequalities?',
    answer:
      'Equations ask where f(x) = 0 (roots). Inequalities ask where f(x) is positive or negative (intervals).',
  },
];
