import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SUB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sub-what', label: 'What is a subset?' },
  { id: 'sub-proper', label: 'What is a proper subset?' },
  { id: 'sub-how', label: 'How to find all subsets' },
  { id: 'sub-count', label: 'Number of subsets' },
  { id: 'sub-use', label: 'How to use this calculator' },
  { id: 'sub-rules', label: 'Subset rules' },
  { id: 'sub-faq', label: 'FAQs' },
];

export const SUB_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the number of subsets?',
    answer: 'Use N = 2ⁿ where n is the number of distinct elements in the set.',
  },
  {
    question: 'Is the empty set a subset of every set?',
    answer: 'Yes. ∅ ⊆ A for every set A.',
  },
  {
    question: 'Is the empty set a proper subset of every nonempty set?',
    answer:
      'Yes. ∅ ⊂ A whenever A is nonempty. The empty set is not a proper subset of itself.',
  },
  {
    question: 'What is the difference between a subset and a proper subset?',
    answer:
      'A subset may equal the original set (A ⊆ A). A proper subset must be different (A ⊄ A).',
  },
  {
    question: 'How many subsets does a set with 3 elements have?',
    answer: '2³ = 8 subsets.',
  },
  {
    question: 'How many proper subsets does a set with 4 elements have?',
    answer: '2⁴ − 1 = 15 proper subsets.',
  },
  {
    question: 'Is every set a subset of itself?',
    answer: 'Yes. A ⊆ A for every set A.',
  },
  {
    question: 'Can a set contain duplicate elements?',
    answer:
      'No. Mathematical sets store distinct elements; duplicates are ignored.',
  },
  {
    question: 'What is a power set?',
    answer:
      'The power set 𝒫(A) is the collection of all subsets of A, including ∅ and A.',
  },
  {
    question: 'Can an empty set have subsets?',
    answer: 'Yes. ∅ has exactly one subset: itself (2⁰ = 1).',
  },
];
