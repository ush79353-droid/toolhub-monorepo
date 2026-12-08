import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SEMESTER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sg-pass', label: 'What grade do I need to pass?' },
  { id: 'sg-improve', label: 'How can I improve my grades?' },
  { id: 'sg-use', label: 'How to use the semester grade calculator' },
  { id: 'sg-practice', label: 'Grade average calculator in practice' },
  { id: 'sg-faq', label: 'FAQs' },
];

export const SEMESTER_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the weighted grade for a class?',
    answer:
      'Multiply each grade by its weight as a decimal, then add the contributions. Example: 85 × 0.40 + 90 × 0.40 + 80 × 0.20 = 86%. Weights should total 100%.',
  },
  {
    question: 'How do I calculate my semester grade?',
    answer:
      'Combine first quarter, second quarter, and final exam grades using your syllabus weights: Semester = (Q1 × W1) + (Q2 × W2) + (Final × W3). Confirm the weights with your teacher — they are not the same at every school.',
  },
  {
    question: 'How do I calculate what final exam grade I need?',
    answer:
      'Required final = (Desired semester − Q1×W1 − Q2×W2) / W3. If the result is over 100%, the target is not reachable with the final alone. If it is below 0%, the quarters already secured the target.',
  },
  {
    question: 'How do I average two grades from a semester?',
    answer:
      'A simple average adds the grades and divides by two (e.g. (80+90)/2 = 85). A weighted average multiplies each grade by its weight first. If both periods are 50%, the weighted result matches the simple average; otherwise they differ.',
  },
];
