import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IRS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-measure',
    label: 'How to measure ring size in inches',
  },
  {
    id: 'inches-chart',
    label: 'Inches to ring size chart',
  },
  {
    id: 'how-to-use',
    label: 'How to use this inches to ring size converter',
  },
  {
    id: 'similar-tools',
    label: 'Our similar tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const IRS_FAQS: readonly FAQItem[] = [
  {
    question: 'What ring size is equivalent to 2 1/4 inches?',
    answer:
      'It depends whether 2.25 in is diameter or circumference. As circumference: D = 2.25 ÷ π ≈ 0.716 in (≈ 18.19 mm)—near US ~8 on the Omega chart. As diameter: 2.25 in ≈ 57.15 mm, which is outside typical adult finger sizes. Always identify which measurement you have first.',
  },
  {
    question: 'What UK ring size is equivalent to 2 inches?',
    answer:
      'Again, diameter vs circumference matters. Two inches of circumference ≈ 0.637 in diameter (≈ 16.17 mm)—near US ~5.5 / UK K½ on this chart. Two inches of diameter is far too large for a finger ring.',
  },
  {
    question: 'How do I measure my ring size in inches?',
    answer:
      'Measure the inside diameter of a well-fitting ring across the center, or wrap paper/string around the finger, mark the join, and measure that length as inside circumference. Enter either value here.',
  },
  {
    question: 'How do I convert inches into millimeters?',
    answer: 'Multiply inches by 25.4. Example: 0.70 in × 25.4 = 17.78 mm.',
  },
  {
    question: 'Is ring diameter the same as ring circumference?',
    answer:
      'No. Diameter is the straight inside width; circumference is the distance around the inside. They relate by C = πD.',
  },
  {
    question: 'Are US and UK ring sizes the same?',
    answer:
      'No. US & Canada use numbers; UK & Australia use letters. Both map through the same physical diameter on this chart.',
  },
  {
    question: 'What is the difference between European and US ring sizes?',
    answer:
      'European/ISO labels track inner circumference in millimeters; US sizes are a separate numbered scale mapped to the same physical opening.',
  },
  {
    question: 'What should I do if I am between two ring sizes?',
    answer:
      'The converter picks the nearest chart row and flags approximate matches. For comfort rings, many jewelers size up slightly—confirm with a professional.',
  },
  {
    question: 'How accurate are online ring-size converters?',
    answer:
      'They are educational estimates based on published charts. Temperature, knuckle shape, and brand tolerances matter—verify important purchases with a jeweler.',
  },
];
