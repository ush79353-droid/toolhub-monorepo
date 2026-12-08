import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MOLARITY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mol-understanding', label: 'Understanding Molarity' },
  { id: 'mol-mw', label: 'Measuring with Molecular Weight' },
  { id: 'mol-terms', label: 'Disambiguation of Terminology' },
  { id: 'mol-faq', label: 'FAQs' },
];

export const MOLARITY_FAQS: readonly FAQItem[] = [
  {
    question: 'What is molarity?',
    answer:
      'Molarity (M) is moles of solute per liter of solution (mol/L). It is also called molar concentration.',
  },
  {
    question: 'How many values do I enter?',
    answer:
      'Enter exactly three of mass, molecular weight, volume, and concentration. Leave one empty to solve for it.',
  },
  {
    question: 'Example: 100 g NaCl, 58.44 g/mol, 2 L?',
    answer: 'M = 100 / (58.44 × 2) ≈ 0.8556 M.',
  },
  {
    question: 'Where do I get molecular weight?',
    answer:
      'Enter it directly, pick a common chemical, or use the Molecular Weight Calculator for any formula.',
  },
  {
    question: 'Do units matter?',
    answer:
      'Yes. Values convert to grams, g/mol, liters, and mol/L before solving, then display in your selected units.',
  },
];
