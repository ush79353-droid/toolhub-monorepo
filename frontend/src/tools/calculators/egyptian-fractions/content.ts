import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ef-math', label: 'Egyptian math' },
  { id: 'ef-what', label: 'What is an Egyptian fraction?' },
  { id: 'ef-apps', label: 'Applications' },
  { id: 'ef-greedy', label: 'Greedy algorithm' },
  { id: 'ef-examples', label: 'Examples' },
  { id: 'ef-how', label: 'How to use this calculator' },
  { id: 'ef-faq', label: 'FAQs' },
];

export const EF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an Egyptian fraction?',
    answer:
      'A representation of a positive rational as a sum of distinct unit fractions (numerators all 1, different denominators).',
  },
  {
    question: 'How do Egyptian fractions work?',
    answer:
      'You write a/b as 1/n₁ + 1/n₂ + … with pairwise distinct nᵢ so the sum equals a/b exactly.',
  },
  {
    question: 'What is the Egyptian fraction of 4/5?',
    answer: 'Using the greedy algorithm: 4/5 = 1/2 + 1/4 + 1/20.',
  },
  {
    question: 'Are Egyptian fractions unique?',
    answer:
      'No. Many rationals have multiple valid expansions. The greedy method picks one specific expansion.',
  },
  {
    question: 'What is the greedy Egyptian fraction algorithm?',
    answer:
      'At each step choose n = ⌈b/a⌉, subtract 1/n from a/b, simplify the remainder, and repeat until nothing remains.',
  },
  {
    question: 'Can Egyptian fractions represent improper fractions?',
    answer:
      'Yes. This calculator peels off the integer part, then expands the proper remainder into unit fractions.',
  },
  {
    question: 'Why are Egyptian fractions important?',
    answer:
      'They appear in ancient Egyptian arithmetic and remain a classic topic in number theory and math education.',
  },
  {
    question: 'Can I calculate Egyptian fractions online?',
    answer:
      'Yes — enter numerator and denominator here; the greedy expansion and verification update automatically.',
  },
  {
    question: 'Are all Egyptian fraction denominators different?',
    answer:
      'Yes by definition: unit fractions in an Egyptian expansion must have distinct denominators.',
  },
  {
    question: 'Can Egyptian fractions be negative?',
    answer:
      'Classic expansions use positive unit fractions. This tool rejects negative inputs rather than silently flipping the sign.',
  },
];
