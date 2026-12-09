import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ui-symbols', label: 'Union and intersection symbols' },
  { id: 'ui-vs', label: 'Union vs. intersection' },
  { id: 'ui-examples', label: 'Examples' },
  { id: 'ui-difference', label: 'Set difference' },
  { id: 'ui-symmetric', label: 'Symmetric difference' },
  { id: 'ui-complement', label: 'Complement' },
  { id: 'ui-venn', label: 'Venn diagrams' },
  { id: 'ui-how', label: 'How to use this calculator' },
  { id: 'ui-faq', label: 'FAQs' },
];

export const UI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the difference between union and intersection?',
    answer:
      'Union (∪) combines all distinct elements from the sets. Intersection (∩) keeps only elements that appear in every selected set.',
  },
  {
    question: 'How do you calculate the union of two sets?',
    answer:
      'List every element from A and B, then remove duplicates. The result is A ∪ B.',
  },
  {
    question: 'How do you calculate the intersection of two sets?',
    answer:
      'Keep only elements that belong to both A and B. That collection is A ∩ B.',
  },
  {
    question: 'Can two sets have an empty intersection?',
    answer:
      'Yes. Disjoint sets share no elements, so A ∩ B = ∅.',
  },
  {
    question: 'What is the symbol for union?',
    answer: 'The union symbol is ∪.',
  },
  {
    question: 'What is the symbol for intersection?',
    answer: 'The intersection symbol is ∩.',
  },
  {
    question: 'What is the difference between A − B and B − A?',
    answer:
      'Set difference depends on order. A − B keeps elements only in A; B − A keeps elements only in B.',
  },
  {
    question: 'What is a symmetric difference?',
    answer:
      'A △ B contains elements in exactly one of the two sets: (A − B) ∪ (B − A).',
  },
  {
    question: 'How do you find the complement of a set?',
    answer:
      'Choose a universal set U that contains A, then compute Aᶜ = U − A.',
  },
  {
    question: 'Can I calculate the union of three sets?',
    answer:
      'Yes. Use multiple-set union to compute A ∪ B ∪ C (and more sets if needed).',
  },
  {
    question: 'How do you find the cardinality of a union?',
    answer:
      'For two sets: |A ∪ B| = |A| + |B| − |A ∩ B| (inclusion–exclusion).',
  },
  {
    question: 'Are union and intersection commutative?',
    answer:
      'Yes. A ∪ B = B ∪ A and A ∩ B = B ∩ A.',
  },
  {
    question: 'Can a set contain duplicate elements?',
    answer:
      'No. Mathematical sets store distinct elements; duplicates are ignored.',
  },
  {
    question: 'What is a Venn diagram?',
    answer:
      'Overlapping circles show how sets share elements: exclusive regions and the intersection.',
  },
];
