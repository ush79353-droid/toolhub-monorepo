import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ps-intro', label: 'Introduction' },
  { id: 'ps-sets', label: 'Sets and subsets' },
  { id: 'ps-definition', label: 'What is a power set?' },
  { id: 'ps-cardinality', label: 'Cardinality of a power set' },
  { id: 'ps-subset-sizes', label: 'Number of elements in subsets' },
  { id: 'ps-example', label: 'Example: using this calculator' },
  { id: 'ps-faq', label: 'FAQs' },
];

export const PS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the number of subsets?',
    answer:
      'A set with n distinct elements has exactly 2ⁿ subsets (including ∅ and the set itself).',
  },
  {
    question: 'How do I write a power set?',
    answer:
      'List ∅, every singleton, every larger combination, and the original set. Together they form 𝒫(A).',
  },
  {
    question: 'How many subsets are there in a set with 4 elements?',
    answer: '2⁴ = 16 subsets.',
  },
  {
    question: 'What is the power set of an empty set?',
    answer:
      '𝒫(∅) = {∅}. It contains one element: the empty set itself (2⁰ = 1).',
  },
  {
    question: 'How do I find the power set?',
    answer:
      'For each element, choose include or exclude. Enumerating all 2ⁿ choices yields 𝒫(A).',
  },
  {
    question: 'How do I find subsets?',
    answer:
      'Any collection of elements from A (including none or all) is a subset of A.',
  },
  {
    question: 'Is the empty set a subset of every set?',
    answer: 'Yes. ∅ ⊆ A for every set A.',
  },
  {
    question: 'Is a set a subset of itself?',
    answer: 'Yes. A ⊆ A for every set A.',
  },
  {
    question: 'What is the difference between a set and a power set?',
    answer:
      'A set contains elements. Its power set contains all subsets of that set.',
  },
];
