import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cl-fill', label: 'How do I fill a container?' },
  { id: 'cl-chart', label: 'Container size chart' },
  { id: 'cl-volume', label: 'How to calculate container volume' },
  { id: 'cl-how', label: 'How to use container loading calculator' },
  { id: 'cl-consider', label: 'Package loading considerations' },
  { id: 'cl-faq', label: 'FAQs' },
];

export const CL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I fill a container?',
    answer:
      'Plan with internal dimensions, package sizes, allowed orientations, stacking limits, and payload. This calculator estimates axis-aligned counts and utilization—real loads also need securing, aisle/access, and carrier rules.',
  },
  {
    question: 'Can I fit an 8-meter-long item in a container?',
    answer:
      'Only if an internal length ≥ 8 m (for example a 40ft ≈12.03 m or 45ft HC ≈13.56 m in this reference set). A standard 20ft (~5.9 m internal) cannot fit an 8 m rigid item lengthwise.',
  },
  {
    question: 'How many 5×5×5 inches packages can fit in a standard 20ft container?',
    answer:
      'Use the calculator with 20ft internals and 5 in cubes—it evaluates orientations and returns floor(L)×floor(W)×floor(H). The count is a physical grid estimate, not a volume-only quotient.',
  },
  {
    question: 'What is the volume of a 20ft shipping container?',
    answer:
      'Using ≈5.9 × 2.35 × 2.39 m internals gives about 33.1–33.2 m³. Specs vary by manufacturer; usable space is often less.',
  },
  {
    question: 'What is the volume of a 40ft shipping container?',
    answer:
      'Standard 40ft ≈12.03 × 2.35 × 2.39 m (~67.7 m³). 40ft high cube is taller (~2.69 m) ≈76.4 m³ in this reference table.',
  },
  {
    question: 'What is the difference between a standard and high-cube container?',
    answer:
      'High-cube units are taller internally (about 2.69 m vs ~2.39 m here), increasing volume for the same footprint.',
  },
  {
    question: 'How do I calculate container loading capacity?',
    answer:
      'Physical estimate: for each orientation, multiply floor divisions along length, width, and height; take the maximum. Volume÷package volume is only a theoretical upper bound.',
  },
  {
    question: 'Does package orientation affect container loading?',
    answer:
      'Yes. Different axis alignments can change how many floor() cells fit. Lock orientation if the package cannot be rotated.',
  },
  {
    question: 'Can I load different-sized packages in one container?',
    answer:
      'Enable multiple package types. The tool uses a greedy free-space heuristic—not a proven optimal 3D packer—and labels that limitation.',
  },
  {
    question: 'What is container utilization?',
    answer:
      'Used package volume ÷ container volume × 100. High utilization can still leave awkward voids that block more packages.',
  },
  {
    question: 'What is the difference between container volume and payload capacity?',
    answer:
      'Volume is space (m³). Payload is mass (kg) the container structure/road limits allow. You can hit either limit first.',
  },
  {
    question: 'How much weight can a shipping container carry?',
    answer:
      'This tool ships approximate payload kg per preset (e.g. ~21.7 t for 20ft). Always verify the CSC plate and route limits for the actual unit.',
  },
  {
    question: 'Can irregularly shaped packages be calculated?',
    answer:
      'Approximately—use the bounding box L×W×H. That overestimates true geometric volume and may understate wasted voids.',
  },
  {
    question: 'How can I maximize container space?',
    answer:
      'Try alternate orientations, mix SKUs carefully, respect stack limits, and compare utilization vs payload. Leave room for securing and access.',
  },
];
