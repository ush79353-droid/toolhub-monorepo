import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { GSM_CATEGORIES } from './types';

export const PAPER_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'pw-chart', label: 'Paper weight chart' },
  { id: 'pw-meaning', label: 'What does paper weight mean?' },
  { id: 'pw-basis', label: 'Basis weight of paper' },
  { id: 'pw-table', label: 'Paper weight reference table' },
  { id: 'pw-how', label: 'How to calculate paper weight' },
  { id: 'pw-using', label: 'Using our calculator' },
  { id: 'pw-sample', label: 'Sample calculation' },
  { id: 'pw-sheet', label: 'How much does a sheet weigh?' },
  { id: 'pw-related', label: 'Related calculators' },
  { id: 'pw-faq', label: 'FAQs' },
];

export const PAPER_WEIGHT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is GSM in paper weight?',
    answer:
      'GSM means grams per square meter—the mass of one square meter of paper. Higher GSM usually means heavier paper.',
  },
  {
    question: 'How should I calculate the weight of a sheet of paper?',
    answer:
      'Identify GSM, convert width and height to meters, multiply for area (m²), then multiply area by GSM to get grams per sheet.',
  },
  {
    question: 'What weight is copy paper?',
    answer:
      'Common office copy paper is often around 70–80 GSM, depending on the market and product line.',
  },
  {
    question: 'Does higher GSM mean thicker paper?',
    answer:
      'Usually heavier, but thickness also depends on density and manufacturing. Two sheets can share GSM and differ in caliper.',
  },
  {
    question: 'How much does 500 sheets of A4 paper weigh?',
    answer:
      'At 80 GSM, about 2.495 kg (2494.8 g). Change GSM in the calculator for other grades.',
  },
  {
    question: 'What is the difference between GSM and basis weight?',
    answer:
      'GSM is mass per square meter. Basis weight is the weight of 500 sheets at a grade’s parent size—grades are not directly comparable without conversion.',
  },
  {
    question: 'Can I calculate custom paper sizes?',
    answer:
      'Yes. Choose Custom, enter width and height, and pick a length unit. Changing units converts the displayed numbers while keeping physical size.',
  },
  {
    question: 'Which units does the calculator support?',
    answer: 'Grams, kilograms, milligrams, pounds, and ounces.',
  },
];

export const REFERENCE_ROWS = GSM_CATEGORIES.filter(
  (c) => c.gsm != null && c.id !== 'photo' && c.id !== 'custom',
).map((c) => ({
  type: c.label,
  gsm: c.gsm!,
  uses: c.uses,
  classification: c.classification,
}));
