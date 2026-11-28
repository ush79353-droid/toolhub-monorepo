import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DILUTION_RATIO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Dilution Ratio Calculator' },
  { id: 'what', label: 'What Is a Dilution Ratio?' },
  { id: 'how-works', label: 'How Does a Dilution Ratio Work?' },
  { id: 'conventions', label: 'Concentrate-to-Solvent vs. Concentrate-to-Final' },
  { id: 'how-calc', label: 'How to Calculate a Dilution Ratio' },
  { id: 'concentrate-vol', label: 'How to Calculate Concentrate Volume' },
  { id: 'water-vol', label: 'How to Calculate Water Volume' },
  { id: 'final-vol', label: 'How to Calculate Final Solution Volume' },
  { id: 'one-one', label: 'What Does a 1:1 Ratio Mean?' },
  { id: 'one-four', label: 'What Does a 1:4 Dilution Mean?' },
  { id: 'one-ten', label: 'What Does a 1:10 Dilution Mean?' },
  { id: 'one-twenty', label: 'What Does a 1:20 Dilution Mean?' },
  { id: 'one-fifty', label: 'What Does a 1:50 Dilution Mean?' },
  { id: 'one-hundred', label: 'What Does a 1:100 Dilution Mean?' },
  { id: 'formula', label: 'Dilution Ratio Formula' },
  { id: 'factor', label: 'Dilution Factor Explained' },
  { id: 'percentage', label: 'Dilution Percentage Formula' },
  { id: 'how-dilute', label: 'How to Dilute Concentrated Solutions' },
  { id: 'ratio-to-pct', label: 'Convert Dilution Ratios Into Percentages' },
  { id: 'prep-liter', label: 'How to Prepare a 1-Liter Diluted Solution' },
  { id: 'prep-gallon', label: 'How to Prepare a 1-Gallon Diluted Solution' },
  { id: 'from-concentrate', label: 'Dilution From a Known Concentrate Volume' },
  { id: 'chart', label: 'Dilution Reference Chart' },
  { id: 'mistakes', label: 'Common Dilution Calculation Mistakes' },
  { id: 'safety', label: 'Safe Handling of Household Concentrates' },
  { id: 'how-to-use', label: 'How to Use the Dilution Ratio Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'dr-faq', label: 'Frequently Asked Questions' },
];

export const DILUTION_RATIO_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a dilution ratio?',
    answer:
      'A dilution ratio states how many parts of concentrate relate to parts of solvent or to the final solution. Always confirm which convention the label uses.',
  },
  {
    question: 'How do you calculate a dilution ratio?',
    answer:
      'From measured volumes, simplify concentrate : solvent (or concentrate : final). From a known ratio and final volume, compute concentrate as a fraction of the total.',
  },
  {
    question: 'What does a 1:1 dilution mean?',
    answer:
      'As concentrate : solvent, equal parts of each (50% concentrate). As concentrate : final, one part concentrate in two total parts (50% as well when solvent fills the remainder).',
  },
  {
    question: 'What does a 1:2 dilution mean?',
    answer:
      'Concentrate : solvent → 1 part concentrate + 2 parts solvent (33.3% concentrate). Concentrate : final → 1 of 2 total parts (50% concentrate). The conventions differ.',
  },
  {
    question: 'What does a 1:4 dilution mean?',
    answer:
      'As concentrate : solvent, 1 + 4 = 5 parts; 20% concentrate. That mixture equals a 1:5 concentrate-to-final ratio.',
  },
  {
    question: 'What does a 1:5 dilution mean?',
    answer:
      'If concentrate : final, concentrate is 20% of the finished solution. If concentrate : solvent, concentrate is 1/6 ≈ 16.7%. Confirm the definition on the product label.',
  },
  {
    question: 'What does a 1:10 dilution mean?',
    answer:
      'Concentrate : solvent → about 9.09% concentrate. Concentrate : final → 10% concentrate.',
  },
  {
    question: 'What does a 1:20 dilution mean?',
    answer:
      'Concentrate : solvent → ≈4.76% concentrate. Concentrate : final → 5% concentrate.',
  },
  {
    question: 'What does a 1:50 dilution mean?',
    answer:
      'Concentrate : solvent → ≈1.96% concentrate. Concentrate : final → 2% concentrate.',
  },
  {
    question: 'What does a 1:100 dilution mean?',
    answer:
      'Concentrate : solvent → ≈0.99% concentrate. Concentrate : final → 1% concentrate.',
  },
  {
    question: 'How much water do I add for a 1:4 dilution?',
    answer:
      'For concentrate : solvent at final volume Vf, water = Vf × 4/5. Example: 1000 mL final → 800 mL water and 200 mL concentrate.',
  },
  {
    question: 'How much concentrate is needed for 1 liter?',
    answer:
      'Depends on the ratio and convention. For 1:4 concentrate : solvent, use 200 mL concentrate per liter of finished mix.',
  },
  {
    question: 'How do I calculate solvent volume?',
    answer:
      'Solvent volume = final volume − concentrate volume when volumes are treated as additive.',
  },
  {
    question: 'How do I calculate final volume?',
    answer:
      'From concentrate and a concentrate : solvent ratio a:b, Vf = Vc × (a+b)/a. From solvent, Vf = Vs × (a+b)/b.',
  },
  {
    question: 'What is the dilution factor?',
    answer:
      'Dilution factor DF = final volume ÷ concentrate volume. DF = 10 means the concentrate was diluted tenfold by volume.',
  },
  {
    question: 'How is dilution factor calculated?',
    answer: 'DF = Vf / Vc. For a 1:4 concentrate-to-solvent mix, DF = 5.',
  },
  {
    question: 'How do I convert a dilution ratio into a percentage?',
    answer:
      'Concentrate % = (Vc / Vf) × 100. For concentrate : solvent a:b, Pc = 100 × a/(a+b).',
  },
  {
    question: 'Is a dilution ratio the same as a dilution factor?',
    answer:
      'No. A ratio compares parts; the dilution factor is the fold change Vf/Vc. Related, but not identical labels.',
  },
  {
    question: 'How do I simplify a dilution ratio?',
    answer:
      'Divide both parts by their greatest common divisor (or use a rational approximation for decimals). Example: 250:750 → 1:3.',
  },
  {
    question: 'How do I calculate a dilution using gallons?',
    answer:
      'Pick US or Imperial gallons in the unit selector, enter the final volume, and apply the same ratio math—do not mix US and Imperial gallons.',
  },
  {
    question: 'What is the difference between concentrate and solvent?',
    answer:
      'Concentrate is the stronger starting liquid; solvent (often water) is what you add to dilute it.',
  },
  {
    question: 'Can I use this calculator for household cleaning products?',
    answer:
      'Yes for estimating mixing quantities of nonhazardous household dilutions when the label states a ratio. Always follow the product’s instructions and safety data.',
  },
  {
    question: 'How do I prepare a 1:10 solution?',
    answer:
      'Choose the convention, set final volume, and mix the calculated concentrate and water. For concentrate : solvent 1:10 into 1 L, use ≈90.9 mL concentrate and ≈909.1 mL water.',
  },
  {
    question: 'What is the difference between a 1:4 and 1:5 dilution?',
    answer:
      'Under concentrate : solvent they differ (20% vs ≈16.7%). A 1:4 concentrate-to-solvent mix is equivalent to a 1:5 concentrate-to-final mix (both 20%).',
  },
  {
    question: 'Why do dilution ratio definitions matter?',
    answer:
      'Misreading concentrate : solvent as concentrate : final (or the reverse) changes the mixture strength and can waste product or under-dilute.',
  },
];
