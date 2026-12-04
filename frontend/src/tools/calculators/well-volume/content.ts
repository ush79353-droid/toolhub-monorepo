import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WELL_VOLUME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'why-volume',
    label: 'Why do you need to figure the water volume of your well?',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate the volume of water in a well',
  },
  { id: 'well-equation', label: 'Well volume equation' },
  { id: 'well-treatment', label: 'Well water treatment' },
  { id: 'fun-fact', label: 'Fun Fact!' },
];

export const WELL_VOLUME_FAQS: readonly FAQItem[] = [
  {
    question: 'Is geometric well volume the same as well yield?',
    answer:
      'No. Geometry estimates stored water in the casing/bore for a cylindrical model. Sustainable yield depends on the aquifer, pump, and recovery—not just cylinder volume.',
  },
  {
    question: 'What is static water depth?',
    answer:
      'The distance from the surface (or a defined reference) down to the resting water level. Water column height is total well depth minus that static depth.',
  },
  {
    question: 'Why show “three well volumes”?',
    answer:
      'Some maintenance or disinfection planning references multiples of well volume. It is not a chemical dose—follow product and health-authority guidance.',
  },
  {
    question: 'Can static water depth equal total depth?',
    answer:
      'Yes; then the water column is zero and water volume is zero. Static depth cannot exceed total depth.',
  },
];
