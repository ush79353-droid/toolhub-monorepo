import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'al-what', label: "What is Amdahl's law and its formula?" },
  { id: 'al-examples', label: "Examples of Amdahl's law and its implications" },
  { id: 'al-multi', label: 'Multiple parallelizable subtasks' },
  { id: 'al-seq-opt', label: 'Optimization of the sequential part' },
  {
    id: 'al-apps',
    label: "Applications and limitations of Amdahl's law",
  },
  { id: 'al-faq', label: 'FAQs' },
];

export const AL_FAQS: readonly FAQItem[] = [
  {
    question: "What is Amdahl's law?",
    answer:
      "Amdahl's law estimates the theoretical speedup of a fixed-size workload when a parallelizable fraction P of the work runs on N processors while the remaining sequential fraction (1−P) stays serial. It highlights that even a small sequential portion caps overall speedup.",
  },
  {
    question: "How do you calculate Amdahl's law?",
    answer:
      'Use S(N) = 1 / ((1 − P) + P / N), where P is the parallelizable fraction of original runtime (0–1) and N is the number of processors. The sequential fraction is Sf = 1 − P. Improved time is original time divided by S(N).',
  },
  {
    question: 'What is the maximum speedup according to Amdahl\'s law?',
    answer:
      'As N grows without bound, Smax = 1 / (1 − P) when P < 1. If 10% of the work is sequential (P = 0.9), Smax = 10× no matter how many processors you add. When P = 1 (fully parallel), the ideal model is unbounded.',
  },
  {
    question: 'What happens when the number of processors increases?',
    answer:
      'Speedup rises with N but with diminishing returns: each added processor helps less because the sequential fraction still takes the same absolute time. The curve approaches Smax asymptotically.',
  },
  {
    question: "Can Amdahl's law predict real-world performance?",
    answer:
      'It is an upper-bound model for a fixed workload. Real systems lose performance to communication, synchronization, memory bandwidth, load imbalance, and I/O—so measured speedups are usually lower than the formula predicts.',
  },
  {
    question:
      'What is the difference between parallel and sequential processing?',
    answer:
      'Sequential (serial) work must run on a single thread of control—initialization, reductions that depend on prior results, or inherently ordered steps. Parallel work can be split across processors (independent iterations, map stages). Amdahl\'s law combines both in one speedup estimate.',
  },
];
