import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mw-terms', label: 'Atomic Weight, Molecular Weight, and Molar Mass' },
  { id: 'mw-how', label: 'Calculating Molecular Weight and Molar Mass' },
  { id: 'mw-examples', label: 'Worked Chemical Formula Examples' },
  { id: 'mw-table', label: 'Table of Abridged Standard Atomic Weights' },
  { id: 'mw-faq', label: 'FAQs' },
];

export const MW_FAQS: readonly FAQItem[] = [
  {
    question: 'What is molecular weight?',
    answer:
      'It is the sum of the relative atomic masses of the atoms in a molecule (Mr). Numerically it matches molar mass in g/mol.',
  },
  {
    question: 'How do I enter Ca(OH)2?',
    answer:
      'Type Ca(OH)2. The parser multiplies O and H inside the parentheses by 2.',
  },
  {
    question: 'How do hydrates work?',
    answer:
      'Use a middle dot, e.g. CuSO4·5H2O. The coefficient multiplies the water formula that follows.',
  },
  {
    question: 'Why are some atomic weights marked NA?',
    answer:
      'Some radioactive elements lack a standard atomic weight; the table shows a representative mass number instead.',
  },
];
