import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MS_GPA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ms-avg', label: 'What is the average GPA?' },
  { id: 'ms-purpose', label: 'Purpose of school grades' },
  { id: 'ms-improve', label: 'What can I do to improve my middle school grades?' },
  { id: 'ms-how', label: 'How to calculate middle school GPA' },
  { id: 'ms-practice', label: 'Middle school GPA calculator in practice' },
  { id: 'ms-faq', label: 'FAQs' },
];

export const MS_GPA_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good GPA for middle school?',
    answer:
      'It depends on your school’s scale. Around 3.0 or higher is generally a solid result on a traditional 4.0-style scale, but expectations vary.',
  },
  {
    question: 'How is middle school GPA calculated?',
    answer:
      'Convert each letter grade to points, then either average the points (unweighted) or weight by credits: Σ(points × credits) / Σ(credits).',
  },
  {
    question: 'Does middle school GPA matter for high school?',
    answer:
      'Policies differ. Some schools use middle school grades for placement or planning; others do not fold them into high school GPA. Ask your counselor.',
  },
  {
    question: 'What is the difference between weighted and unweighted GPA?',
    answer:
      'Unweighted averages grade points equally. Weighted multiplies by course credits (or other school-defined weights) so heavier courses count more.',
  },
  {
    question: 'Can I calculate GPA without course credits?',
    answer:
      'Yes—use unweighted mode to average grade points when every course counts the same.',
  },
  {
    question: 'What GPA is considered excellent?',
    answer:
      'About 3.5+ is often considered strong on a traditional 4.0-style scale, but schools differ—especially when A+ is worth 4.3.',
  },
  {
    question: 'Can I calculate cumulative GPA?',
    answer:
      'Yes. Combine previous GPA×credits with current GPA×credits, then divide by total credits. Enable the cumulative option in Advanced options.',
  },
];
