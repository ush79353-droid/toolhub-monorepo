import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FINAL_GRADE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fg-what', label: 'What is your final grade?' },
  { id: 'fg-importance', label: 'The importance of final grade calculation' },
  { id: 'fg-systems', label: 'What different grading systems mean' },
  {
    id: 'fg-mastery',
    label: "Why a good grade doesn't necessarily mean you've mastered the subject",
  },
  { id: 'fg-how-to-use', label: 'How to use the final grade calculator' },
  {
    id: 'fg-everything',
    label: 'Everything you need to know about a final grade',
  },
  { id: 'fg-how-calculate', label: 'How to calculate your final grade' },
  { id: 'fg-improve', label: 'How to improve your grades' },
  { id: 'fg-faq', label: 'FAQs' },
];

export const FINAL_GRADE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my final grade?',
    answer:
      'Combine your current grade C with final exam score E using weight W (as a decimal): F = C×(1−W) + E×W. Example: 85% current, 30% exam weight, 90% on the exam → 85×0.7 + 90×0.3 = 86.5%.',
  },
  {
    question: 'What score do I need on my final exam to get an A?',
    answer:
      'Enter your current grade, exam weight, and target (often ~90% for an A, depending on your scale). Required exam E = (T − C×(1−W)) / W. If E > 100%, that target is not reachable with the final alone.',
  },
  {
    question: 'How much does a final exam affect your grade?',
    answer:
      'Impact equals its syllabus weight. A 40% final moves the course grade much more than a 10% final for the same exam score change.',
  },
  {
    question:
      'Can I calculate my final grade without knowing my final exam score?',
    answer:
      'Yes. Use required-exam mode with a target grade, or try hypothetical exam scores in final-course mode to see projected outcomes.',
  },
  {
    question: 'What is a weighted final grade?',
    answer:
      'Each assessment contributes (score/max)×weight%. The course grade is the sum of those contributions when weights total 100%.',
  },
  {
    question: 'What happens if I get 100% on my final exam?',
    answer:
      'That yields your maximum possible course grade: F_max = C×(1−W) + 100×W. The results panel shows this when current grade and exam weight are set.',
  },
  {
    question: 'How do I calculate my final grade using points?',
    answer:
      'Grade% = (points earned ÷ total possible points) × 100. Optionally add final-exam points to both earned and possible totals.',
  },
  {
    question: 'Can I calculate what grade I need to pass?',
    answer:
      'Set the target to your institution’s passing threshold (often 60% or a letter cutoff) and solve for the required final exam score.',
  },
  {
    question: 'Does a final exam always count for 30% of the grade?',
    answer:
      'No. Weight comes from the course syllabus and can vary widely. Enter the weight your instructor publishes.',
  },
  {
    question: 'Can I use this calculator for college and high school grades?',
    answer:
      'Yes for percentage-based systems when assessment weights are known. Letter cutoffs and policies still differ by school—confirm locally.',
  },
];
