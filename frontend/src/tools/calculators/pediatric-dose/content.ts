import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_DOSE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Calculator?' },
  { id: 'formulas', label: 'Formulas' },
  { id: 'frequency', label: 'Frequency Abbreviations' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const PEDIATRIC_DOSE_FAQS = [
  {
    question: 'What does mg/kg/day mean?',
    answer:
      'The prescribed amount of drug in milligrams for each kilogram of body weight for the entire day. This calculator divides that daily amount across the selected dosing frequency before converting to mL.',
  },
  {
    question: 'How is concentration entered?',
    answer:
      'Enter the labeled mass of active drug and the volume that mass is dissolved in (for example 120 mg per 5 mL). Concentration used internally is mass ÷ volume in mg/mL.',
  },
  {
    question: 'Does this tool choose a pediatric dose?',
    answer:
      'No. You must enter the dose from a clinician or product label. The calculator only converts that order into a liquid volume using the concentration you provide.',
  },
] as const;
