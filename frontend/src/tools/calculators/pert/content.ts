import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PERT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pert-what', label: 'What is PERT?' },
  { id: 'pert-how', label: 'How does this PERT calculator work?' },
  { id: 'pert-example', label: 'Example of using the PERT formula' },
];

export const PERT_FAQS: readonly FAQItem[] = [
  {
    question: 'What does PERT stand for?',
    answer:
      'Program Evaluation and Review Technique—a project-management method for estimating activity durations when times are uncertain.',
  },
  {
    question: 'How do you calculate PERT time?',
    answer:
      'TE = (O + 4M + P) / 6, where O is optimistic, M most probable, and P pessimistic. The most probable estimate is weighted four times as heavily as O or P.',
  },
  {
    question: 'What is the PERT standard deviation formula?',
    answer:
      'SD = (P − O) / 6. A wider spread between pessimistic and optimistic estimates implies greater uncertainty.',
  },
  {
    question: 'What is the PERT Z-score?',
    answer:
      'Z = (D − TE) / SD, where D is the desired completion time. It measures how many standard deviations the target sits above or below the expected duration.',
  },
  {
    question: 'What does a positive Z-score mean?',
    answer:
      'The desired completion time is later than the expected PERT time, so the approximated on-time probability is above 50%.',
  },
  {
    question: 'What does a negative Z-score mean?',
    answer:
      'The desired completion time is earlier than the expected PERT time, so the approximated on-time probability is below 50%.',
  },
  {
    question: 'What is the probability of completing a project on time?',
    answer:
      'Under the basic PERT normal approximation, P(T ≤ D) = Φ(Z) using the standard normal CDF. It is an estimate, not a guarantee.',
  },
  {
    question: 'Is PERT suitable for every project?',
    answer:
      'It is useful when a duration is uncertain and three-point estimates are available. Complex networks need critical-path and activity-variance analysis; a single SD does not capture every dependency.',
  },
];
