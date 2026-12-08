import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GPA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gpa-what', label: 'What is GPA?' },
  { id: 'gpa-scale', label: 'GPA grading scale' },
  { id: 'gpa-how', label: 'How to calculate GPA' },
  { id: 'gpa-cumulative', label: 'How to calculate cumulative GPA' },
  { id: 'gpa-examples', label: 'GPA calculation examples' },
  { id: 'gpa-improve', label: 'How to improve your GPA' },
  { id: 'gpa-faq', label: 'FAQs' },
];

export const GPA_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good GPA?',
    answer:
      'It depends on your school, program, and goals. Many view ~3.0+ as solid on a 4.0 scale, while competitive programs often expect higher. Confirm local norms.',
  },
  {
    question: 'How do I calculate my GPA?',
    answer:
      'Convert each grade to points, multiply by credit hours, sum those quality points, then divide by total credits: GPA = Σ(GP×CH) / Σ(CH).',
  },
  {
    question: 'What is the difference between GPA and CGPA?',
    answer:
      'Semester GPA covers one term. Cumulative GPA (CGPA) weights all completed terms by their credit hours together.',
  },
  {
    question: 'What is a 4.0 GPA?',
    answer:
      'On a standard 4.0 scale it usually means straight A-level performance (A/A+ mapped to 4.0). Some schools use 4.3 or 5.0 maxima instead.',
  },
  {
    question: 'How many credit hours affect GPA?',
    answer:
      'Every course contributes in proportion to its credits. A 4-credit B moves GPA more than a 1-credit B.',
  },
  {
    question: 'Can I calculate GPA using percentages?',
    answer:
      'Yes—use percentage mode with an explicit percent→points map. Schools differ; this tool’s map is illustrative only.',
  },
  {
    question: 'How do I calculate GPA with different credit hours?',
    answer:
      'Always multiply each course’s grade points by its credits before summing. Never average letter grades or GPAs without credits.',
  },
  {
    question: 'Is a 3.5 GPA good?',
    answer:
      'Often considered strong on a 4.0 scale, but meaning varies by major and institution. Use it as one signal among others.',
  },
  {
    question: 'Does GPA reset every semester?',
    answer:
      'Semester GPA is new each term. Cumulative GPA carries forward prior credit-weighted performance unless your school resets for a special policy.',
  },
  {
    question: 'Can I calculate GPA for multiple semesters?',
    answer:
      'Yes—use cumulative mode: combine previous GPA×credits with the new semester GPA×credits, then divide by total credits.',
  },
];
