import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TEST_GRADE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tg-how-calculate', label: 'How to calculate test score' },
  { id: 'tg-letter', label: 'Letter grade distribution' },
  { id: 'tg-use', label: 'Test grade calculator — how to use it' },
  { id: 'tg-advanced', label: 'Test grade calculator — advanced usage' },
  { id: 'tg-faq', label: 'FAQs' },
];

export const TEST_GRADE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my test grade?',
    answer:
      'Find total points available, count points earned (or total − wrong), divide earned by total, then multiply by 100 for the percentage. Map that percentage to a letter using your school’s grading scale.',
  },
  {
    question: 'Is 27 out of 40 a passing grade?',
    answer:
      '27 ÷ 40 × 100 = 67.5%. Under this calculator’s default scale that is a D+. Whether it passes depends on your institution’s cutoff — many courses require 60% or 70% minimum.',
  },
  {
    question: 'What grade is 7 wrong out of 40?',
    answer:
      'Correct = 40 − 7 = 33. Percentage = 33 ÷ 40 × 100 = 82.5%. On the default scale that is a B-. Other schools may label 82.5% differently.',
  },
  {
    question: 'Is 75 out of 80 an A?',
    answer:
      '75 ÷ 80 × 100 = 93.75%. Under the default scale (A starts at 93%), that is an A. Confirm your syllabus — some schools require 94% or higher for an A.',
  },
];
