import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DICE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dice-what', label: 'What is a die?' },
  { id: 'dice-used', label: 'What are dice used for?' },
  { id: 'dice-random', label: 'How random is a die?' },
  { id: 'dice-test', label: 'How to test physical dice' },
  { id: 'dice-vs', label: 'Physical vs virtual dice' },
  { id: 'dice-shapes', label: 'Dice shapes' },
  { id: 'dice-faq', label: 'FAQs' },
];

export const DICE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I roll dice online?',
    answer:
      'Set the number of dice (and sides for custom dice), then click Roll Dice or Start. Results appear after a short animation.',
  },
  {
    question: 'Can I roll multiple dice at once?',
    answer:
      'Yes. The standard roller supports 1–100 six-sided dice; the custom roller supports the same count with 2–1000 faces each.',
  },
  {
    question: 'How do I roll an eight-sided die?',
    answer:
      'Open Non-Conventional Dice Roller, set sides to 8, choose how many dice, then click Start.',
  },
  {
    question: 'What is a D20?',
    answer:
      'A twenty-sided die (icosahedron), common in tabletop role-playing games. Set sides to 20 in the custom roller.',
  },
  {
    question: 'What is the probability of rolling a six?',
    answer:
      'On a fair six-sided die each face has probability 1/6. Short samples can look uneven even when the generator is fair.',
  },
  {
    question: 'Are online dice rollers random?',
    answer:
      'This tool draws unbiased integers with crypto.getRandomValues and rejection sampling when available. That is suitable for games, not for cryptographic secrets or regulated gambling.',
  },
  {
    question: 'What is the difference between D6, D8, D10, D12, and D20?',
    answer:
      'The number is the face count: D6 has six faces, D8 eight, and so on. Larger N means each face is less likely (1/N) on a fair die.',
  },
  {
    question: 'Can I roll custom-sided dice?',
    answer:
      'Yes — any integer from 2 to 1000 faces in the Non-Conventional Dice Roller.',
  },
  {
    question: 'Can I roll 100 dice at once?',
    answer: 'Yes. Both rollers allow up to 100 dice per roll.',
  },
  {
    question: 'How is the total of multiple dice calculated?',
    answer:
      'Add every individual face value. The average is that total divided by the number of dice, shown to two decimal places.',
  },
];
