import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CBM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cbm-what', label: 'What is CBM?' },
  { id: 'cbm-how', label: 'How to calculate CBM?' },
  { id: 'cbm-weight', label: 'Total weight vs. volumetric weight' },
  { id: 'cbm-example', label: 'How to use our shipping cube calculator' },
  { id: 'cbm-containers', label: 'Container types in the cubic meter calculator' },
  { id: 'cbm-irregular', label: 'How to calculate CBM for irregularly shaped packages' },
  { id: 'cbm-sea', label: 'Why CBM calculation for sea shipment matters' },
  { id: 'cbm-faq', label: 'FAQs' },
];

export const CBM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the CBM of a 40-foot container?',
    answer:
      'This calculator uses an approximate internal volume of about 67.7 m³ for a 40-foot standard container (and ~76.4 m³ for a 40-foot high cube). Actual specs vary by manufacturer—treat these as planning references, not guaranteed usable capacity.',
  },
  {
    question: 'How do you calculate CBM with inches?',
    answer:
      'Convert each inch dimension to meters (×0.0254), then multiply L×W×H. The calculator does this when you select inches as the length unit.',
  },
  {
    question: 'Is CBM the same as volume?',
    answer:
      'CBM means cubic meters—a unit of volume. Saying “CBM” usually means volume expressed in m³ for shipping.',
  },
  {
    question: 'What is the difference between CBM and weight?',
    answer:
      'CBM measures space (m³). Weight measures mass (kg). Bulky light cargo can fill volume before hitting weight limits; dense cargo can hit weight first.',
  },
  {
    question: 'How do I calculate CBM for multiple boxes?',
    answer:
      'Per box: CBM = L×W×H (in meters). Total = per-box CBM × quantity. For mixed sizes, enable multiple package mode and sum each line’s total CBM.',
  },
  {
    question: 'What is volumetric weight in shipping?',
    answer:
      'A volume-based “weight” some carriers use for pricing. Here: volumetric kg = (volume in cm³) ÷ divisor. Air often uses 6000, but divisors are not universal—configure yours.',
  },
  {
    question: 'How is chargeable weight calculated?',
    answer:
      'For Air Freight in this tool: chargeable = max(actual kg, volumetric kg). For sea/road/rail/general, chargeable follows actual weight only unless you still enter a divisor for reference volumetric weight.',
  },
  {
    question: 'What is the CBM of a 20-foot container?',
    answer:
      'Approximate internal volume used here is ~33.2 m³. Real containers differ; usable space is often less after packing inefficiencies.',
  },
  {
    question: 'What is the difference between FCL and LCL?',
    answer:
      'FCL (full container load) usually means you book a whole container. LCL (less than container load) consolidates cargo from multiple shippers in shared container space—CBM often drives how space is allocated.',
  },
  {
    question: 'Can CBM be calculated for irregularly shaped packages?',
    answer:
      'Carriers often use a rectangular bounding box (longest L×W×H). That approximates occupied space, not true geometric volume of an irregular object.',
  },
  {
    question: 'Why do shipping companies use CBM?',
    answer:
      'To plan space, consolidate loads, and sometimes price cargo when volume matters more than mass.',
  },
  {
    question: 'Does CBM affect shipping costs?',
    answer:
      'Often yes for ocean LCL and sometimes other modes. Air frequently uses chargeable weight. Exact pricing is carrier-specific—this tool does not quote freight rates.',
  },
  {
    question: 'How do I convert cubic centimeters into cubic meters?',
    answer:
      'Divide cm³ by 1,000,000. Example: 60,000 cm³ = 0.06 m³.',
  },
  {
    question: 'How many cubic meters are in one cubic foot?',
    answer:
      '1 ft³ ≈ 0.0283168 m³ (since 1 ft = 0.3048 m).',
  },
];
