import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FCP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fcp-what', label: 'What is the Fundamental Counting Principle?' },
  { id: 'fcp-examples', label: 'Examples' },
  { id: 'fcp-how', label: 'Using this calculator' },
  { id: 'fcp-faq', label: 'FAQs' },
];

export const FCP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I use the Fundamental Counting Principle?',
    answer:
      'Multiply the number of possible choices at each successive stage: N = n₁ × n₂ × ⋯ × nₖ.',
  },
  {
    question: 'Can permutations be solved using the Fundamental Counting Principle?',
    answer:
      'Yes. Ordered arrangements without repetition are successive choices that shrink: 3×2×1 = 6 for three distinct items.',
  },
  {
    question: 'Does order matter in the Fundamental Counting Principle?',
    answer:
      'The principle counts outcomes across successive stages. Whether order “matters” depends on how you define the process and what counts as a distinct outcome.',
  },
  {
    question:
      'How are the Fundamental Counting Principle, permutations, and combinations related?',
    answer:
      'The counting principle is the general product rule. Permutations count ordered arrangements; combinations count unordered selections. Both can be derived from successive-choice products.',
  },
  {
    question: 'How do I know when to use the Fundamental Counting Principle?',
    answer:
      'Use it when a process has multiple stages and each stage has a known number of available choices that combine independently.',
  },
  {
    question: 'Why do we multiply instead of add?',
    answer:
      'Multiplication counts every pairing of a choice from one stage with a choice from the next. Addition is for mutually exclusive alternatives, not successive combined choices.',
  },
  {
    question: 'Can the Fundamental Counting Principle handle more than three stages?',
    answer:
      'Yes. Multiply the choice counts across all stages — this calculator supports up to 20 stages.',
  },
  {
    question: 'Can choices repeat?',
    answer:
      'If repetition is allowed, a stage’s count may stay the same (e.g. 10×10×10). If not allowed, later stages usually have fewer remaining choices.',
  },
  {
    question: 'What happens if a stage has only one choice?',
    answer: 'Multiplying by 1 leaves the running total unchanged.',
  },
  {
    question:
      'What is the difference between the addition and multiplication counting principles?',
    answer:
      'Multiplication applies to successive independent stages. Addition applies when outcomes are mutually exclusive alternatives in a single stage.',
  },
];
