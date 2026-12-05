import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pc-cost', label: 'How much does it cost to 3D print?' },
  { id: 'pc-filaments', label: '3D printer filaments' },
  { id: 'pc-faq', label: 'FAQs' },
];

export const PC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the cost of 3D printing per foot of filament?',
    answer:
      'It depends on material price, density, and diameter. Convert feet to centimeters, compute weight from π(r)²×length×density, convert to kilograms, then multiply by price per kilogram. Divide that material cost by the length in feet for a per-foot figure.',
  },
  {
    question: 'How do I calculate the 3D print cost?',
    answer:
      'Select filament and density, enter diameter and length (or manual weight), set price per kg, add print time and hourly labor, then apply markup. Final price = (material + labor) × (1 + markup/100).',
  },
  {
    question: 'Can you make a business with a 3D printer?',
    answer:
      'Possibly, if you cover filament, labor, machine amortization, electricity, failed prints, packaging, and a sustainable markup. This calculator estimates material and labor only—not full overhead.',
  },
  {
    question: 'How to 3D print?',
    answer:
      'Obtain or design a 3D model, export a supported file, slice with your printer profile, load filament, start the print, then remove and inspect the finished part. Always follow manufacturer safety guidance.',
  },
];
