import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CM_MM_RING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'convert-cm-mm',
    label: 'How do I convert cm to mm for a ring size?',
  },
  {
    id: 'diameter-vs-circumference',
    label: 'Ring diameter vs. ring circumference',
  },
  {
    id: 'measure-ring',
    label: 'How do I measure my ring size in cm?',
  },
  {
    id: 'how-to-use',
    label: 'How to use the cm to mm ring size converter',
  },
  { id: 'more-tools', label: 'More ring size tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const CM_MM_RING_FAQS: readonly FAQItem[] = [
  {
    question:
      "What's the ring diameter for a 65.5 mm circumference ring?",
    answer:
      'D = C ÷ π = 65.5 ÷ π ≈ 20.85 mm. That falls near larger US chart sizes—use the calculator for the nearest regional equivalents.',
  },
  {
    question: 'How many millimeters are in a centimeter?',
    answer: '10 mm = 1 cm (mm = cm × 10).',
  },
  {
    question: 'How do I convert ring diameter from cm to mm?',
    answer:
      'Multiply centimeters by 10. Example: 1.735 cm diameter = 17.35 mm.',
  },
  {
    question:
      'What is the difference between ring diameter and circumference?',
    answer:
      'Inside diameter is the straight width across the inner opening. Inside circumference is the distance around the inner edge: C = πD.',
  },
  {
    question: 'How do I measure ring size at home?',
    answer:
      'Use a ring that already fits, measure only the inside diameter on a flat surface (not the metal thickness), then enter cm or mm here.',
  },
  {
    question: 'Which ring-size system is used in the US?',
    answer:
      'US & Canada use numeric sizes (often with quarter/half steps) on this chart.',
  },
  {
    question: 'Are UK and US ring sizes the same?',
    answer:
      'No. UK & Australia use letter sizes (with halves). The converter maps both via the shared physical chart.',
  },
  {
    question: 'Can I convert ring sizes between different countries?',
    answer:
      'Yes—choose Convert from, pick a size, or enter a measurement to see US, UK, France/Russia, Germany, Switzerland, and Japan labels.',
  },
  {
    question: 'How accurate are online ring-size calculators?',
    answer:
      'They approximate retail charts. Jewelers and brands vary—verify with a professional fitting when possible.',
  },
  {
    question:
      'Should I measure the inside or outside diameter of a ring?',
    answer:
      'Inside diameter (or inside circumference). Outside measurements include the band thickness and will overstate size.',
  },
];
