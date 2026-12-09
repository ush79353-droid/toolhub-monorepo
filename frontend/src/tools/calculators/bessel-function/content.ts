import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BESSEL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'bessel-intro', label: 'Introduction' },
  { id: 'bessel-ode', label: 'Bessel differential equation' },
  { id: 'bessel-j', label: 'First-kind Bessel function' },
  { id: 'bessel-y', label: 'Second-kind Bessel function' },
  { id: 'bessel-hankel', label: 'Hankel functions' },
  { id: 'bessel-recur', label: 'Recurrence relations' },
  { id: 'bessel-use', label: 'Using this calculator' },
  { id: 'bessel-faq', label: 'FAQs' },
];

export const BESSEL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate Bessel functions using a calculator?',
    answer:
      'Choose real or complex mode, enter the order n and the argument x, then read Jₙ(x) and Yₙ(x) (and the derivative estimates).',
  },
  {
    question: 'What is the maximum value of the Bessel function of the first kind?',
    answer:
      'There is no single universal maximum. Peaks depend on the order and the interval of x you consider.',
  },
  {
    question:
      'What is the difference between Bessel functions of the first and second kind?',
    answer:
      'Jν and Yν are linearly independent solutions of Bessel’s equation. Yν (Neumann function) is singular at the origin for integer orders.',
  },
  {
    question: 'What is the order of a Bessel function?',
    answer:
      'The order ν is the parameter in Bessel’s differential equation; it may be integer or real.',
  },
  {
    question: 'Can Bessel functions have negative orders?',
    answer:
      'Yes. For integer n, J_{−n}(x) = (−1)^n J_n(x) and Y_{−n}(x) = (−1)^n Y_n(x). Non-integer negative orders are independent solutions.',
  },
  {
    question: 'What are Bessel functions used for?',
    answer:
      'Cylindrical waves, vibrations of circular membranes, heat conduction in cylinders, and many electromagnetic boundary-value problems.',
  },
  {
    question: 'What are modified Bessel functions?',
    answer:
      'Iν(x) and Kν(x) solve the modified Bessel equation. This calculator evaluates ordinary Jν and Yν, not the modified pair.',
  },
];
