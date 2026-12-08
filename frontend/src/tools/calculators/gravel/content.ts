import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRAVEL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gravel-understanding', label: 'Understanding gravel' },
  { id: 'gravel-how-much', label: 'How much gravel do I need?' },
  { id: 'gravel-uses', label: 'What is gravel used for?' },
  { id: 'gravel-types', label: 'Types of gravel' },
  { id: 'gravel-related', label: 'Related calculators' },
  { id: 'gravel-faq', label: 'FAQs' },
];

export const GRAVEL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate gravel volume?',
    answer:
      'Convert coverage area to m² and depth to meters, then multiply: volume (m³) = area × depth. Convert to ft³, yd³, or liters as needed.',
  },
  {
    question: 'Why does density matter?',
    answer:
      'Weight = volume × bulk density. Pea gravel, crushed stone, and bank gravel pack differently—pick a profile or enter your supplier’s kg/m³.',
  },
  {
    question: 'Can I estimate cost without a currency symbol?',
    answer:
      'Yes. Enter a numeric unit price and choose /kg, /metric ton, /US short ton, /m³, or /yd³. The tool multiplies quantity by that price.',
  },
  {
    question: 'Is this delivery-accurate?',
    answer:
      'No—compaction, moisture, and grading change real tonnage. Use the result as a planning estimate and confirm with your supplier.',
  },
];
