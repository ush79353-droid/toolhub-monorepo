import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CM_TO_RING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-measure',
    label: 'How to measure your ring size with this cm-to-ring size converter',
  },
  {
    id: 'conversion-chart',
    label: 'How to use the cm-to-ring size conversion chart',
  },
  {
    id: 'other-tools',
    label: 'Our other ring-sizing tools you can use',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const CM_TO_RING_FAQS: readonly FAQItem[] = [
  {
    question: "How do I measure my finger's ring size?",
    answer:
      'Wrap a strip of paper or string around the finger, mark where the ends meet, measure that length in centimeters, then enter it as inside circumference. A ring that already fits or a jeweler’s sizing set is more reliable than string alone.',
  },
  {
    question: 'What ring size measures 6 cm in circumference?',
    answer:
      'D = 60 mm ÷ π ≈ 19.10 mm (≈ 1.910 cm). On the Omega chart that is near US 9.25 / UK S—use the converter for nearest regional labels.',
  },
  {
    question: 'How many millimeters are in a centimeter?',
    answer: '10 mm = 1 cm.',
  },
  {
    question: 'How do I convert cm to ring size?',
    answer:
      'Enter inside circumference or diameter in cm. The tool converts to millimeters, applies C = πD, and matches the shared international chart.',
  },
  {
    question: 'How do I calculate ring diameter from circumference?',
    answer: 'D = C ÷ π (use the same units for both).',
  },
  {
    question: 'What is the difference between diameter and circumference?',
    answer:
      'Diameter is the straight inside width; circumference is the distance around the inside edge.',
  },
  {
    question: 'Are US and UK ring sizes the same?',
    answer:
      'No. US & Canada use numbers; UK & Australia use letters. Both map through the same physical diameter chart here.',
  },
  {
    question: 'What is the most accurate way to measure ring size?',
    answer:
      'Have a jeweler size your finger with calibrated rings, or carefully measure the inside diameter of a well-fitting ring.',
  },
  {
    question: 'Why do international ring sizes differ?',
    answer:
      'Regions publish different label systems on similar physical openings; charts and brands still vary.',
  },
  {
    question: 'Can I measure my ring size at home?',
    answer:
      'Yes, with care—measure inside diameter/circumference in cm, then convert here. Confirm important purchases with a professional.',
  },
];
