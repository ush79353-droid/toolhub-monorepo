import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AQ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'aq-intro', label: 'Aquarium glass thickness calculator' },
  { id: 'aq-how', label: 'How to calculate thickness' },
  { id: 'aq-volume', label: 'Aquarium volume' },
  { id: 'aq-glass-wt', label: 'Glass weight' },
  { id: 'aq-water-wt', label: 'Water weight' },
  { id: 'aq-sf', label: 'Safety factor' },
  { id: 'aq-types', label: 'Glass types' },
  { id: 'aq-method', label: 'Methodology' },
  { id: 'aq-faq', label: 'FAQs' },
];

export const AQ_FAQS: readonly FAQItem[] = [
  {
    question: 'How thick is aquarium glass?',
    answer:
      'It depends on length, width, water depth, panel support, glass type, and the design safety factor—not on a single fixed rule for all tanks.',
  },
  {
    question: 'How thick is the glass on a 150-gallon aquarium?',
    answer:
      'Gallon capacity alone is not enough. The same volume can be shallow and wide or tall and narrow, which changes pressure and panel spans. Use the tank’s L×W×H and support conditions.',
  },
  {
    question: 'How do I calculate aquarium glass thickness?',
    answer:
      'Convert dimensions to SI units, compute hydrostatic pressure, size each panel with a plate stress formula (and check deflection), round up to stock thickness, then verify with a professional for build decisions.',
  },
  {
    question: 'How thick is a 10-gallon aquarium glass?',
    answer:
      'Small kits vary by brand and footprint. Enter the actual dimensions here for a preliminary estimate; kit tanks often use manufacturer-specified glass.',
  },
  {
    question: 'What safety factor should I use?',
    answer:
      'This tool defaults to 3.8 as a common educational starting point. The right factor depends on your design standard, glass data, and risk tolerance—ask a qualified designer for builds.',
  },
  {
    question: 'Does aquarium glass thickness affect aquarium weight?',
    answer:
      'Yes. Thicker panels increase glass volume and therefore glass weight (volume × density), which adds to the total stand load with the water.',
  },
  {
    question: 'How do I calculate aquarium water weight?',
    answer:
      'Multiply water volume by density. Fresh water is about 1000 kg/m³; saltwater is usually a bit denser. Volume ≈ L × W × H for a rectangular tank.',
  },
  {
    question: 'Is tempered glass suitable for aquariums?',
    answer:
      'Tempered glass has higher tensile capacity but different failure behavior and fabrication limits (holes, edges, thermal stress). Suitability is project-specific—do not assume it is universally better or required.',
  },
];
