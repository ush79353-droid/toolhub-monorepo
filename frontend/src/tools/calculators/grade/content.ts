import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRADE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gr-how', label: 'How the grading calculator works' },
  { id: 'gr-letter', label: 'Letter grade calculator' },
  { id: 'gr-percent', label: 'Grade percentage calculator' },
  { id: 'gr-points', label: 'Grade point calculator' },
  { id: 'gr-weighted', label: 'How to calculate weighted grades' },
  { id: 'gr-pct-how', label: 'How to calculate grade percentage' },
  { id: 'gr-gp-how', label: 'How to calculate grade points' },
  { id: 'gr-faq', label: 'FAQs' },
];

export const GRADE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a 75% letter grade?',
    answer:
      'On the illustrative default scale, 75% falls in the C band (73–76.99). Schools may use different cutoffs — confirm yours.',
  },
  {
    question: 'How do I calculate my final grade percentage?',
    answer:
      'Divide obtained marks by possible marks and multiply by 100, or sum weighted category contributions when assessments have different weights.',
  },
  {
    question: 'How do I calculate weighted grades?',
    answer:
      'For each assessment, compute (obtained ÷ possible) × weight%, then add those contributions. Weights totaling 100% give a complete course grade.',
  },
  {
    question: 'How do I calculate my grade points?',
    answer:
      'Convert percentage to a letter via your scale, then look up grade points (e.g. B+ → 3.30 on a common 4.0 map). Maps vary by institution.',
  },
  {
    question: 'What is the difference between percentage and GPA?',
    answer:
      'Percentage is a course score out of 100. GPA averages credit-weighted grade points across courses on a scale such as 4.0.',
  },
  {
    question: 'How do weighted assignments affect my final grade?',
    answer:
      'Higher-weight assessments move the final percentage more. A 35% final exam outweighs a 10% quiz with the same score change.',
  },
  {
    question: 'How can I calculate the grade I need on my final exam?',
    answer:
      'Use target mode: required = (target − current×completedWeight) / remainingWeight, with weights as decimals. Results above 100% are not achievable under a normal max.',
  },
  {
    question: 'What happens if my assessment weights do not equal 100%?',
    answer:
      'This calculator reports a provisional raw weighted sum and does not silently renormalize. Complete remaining weights for a full course grade.',
  },
  {
    question: 'How do I convert a letter grade into grade points?',
    answer:
      'Use the grade-points mode with a letter, or the editable 4.0-style map (A=4.00, B+=3.30, …). Confirm your school’s official table.',
  },
  {
    question: 'Can I use a custom grading scale?',
    answer:
      'Yes—expand “Custom letter bands & grade points” to edit percentage minima and point values. Avoid overlapping boundaries.',
  },
];
